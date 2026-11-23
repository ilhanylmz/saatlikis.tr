<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Google'ın JS render etmeden görebileceği meta tagları
 * doğrudan HTML'e inject eder. Inertia Head tagları sadece
 * client-side çalışır, bu middleware server-side SEO sağlar.
 */
class InjectSEOMeta
{
    private const SITE_URL = 'https://saatlikis.tr';
    private const SITE_NAME = 'Saatlik İş';
    private const DEFAULT_DESC = "Türkiye'nin en büyük saatlik iş platformu. Part-time, yarı zamanlı ve günlük iş ilanları. İstanbul, Ankara, İzmir ve tüm Türkiye'de binlerce iş fırsatı.";
    private const DEFAULT_IMAGE = 'https://saatlikis.tr/images/og-default.png';

    public function handle(Request $request, Closure $next): Response
    {
        // Zararlı/anlamsız query parametrelerini temizle ve redirect et
        $queryString = $request->server->get('QUERY_STRING', '');
        if ($queryString !== '') {
            $allowedParams = ['search', 'q', 'city', 'category', 'page', 'sort', 'type', 'loc', 'selected', 'district', 'wage', 'urgent'];
            $params = [];
            parse_str($queryString, $params);
            $cleanParams = array_intersect_key($params, array_flip($allowedParams));
            $cleanParams = array_filter($cleanParams, fn($v) => $v !== '' && $v !== 'null' && $v !== 'undefined');
            $newQuery = http_build_query($cleanParams);
            if ($newQuery !== $queryString) {
                $cleanUrl = $request->url() . ($newQuery ? '?' . $newQuery : '');
                return redirect($cleanUrl, 301);
            }
        }

        $response = $next($request);

        // Sadece HTML response'lara uygula
        if (!method_exists($response, 'getContent') || !method_exists($response, 'setContent')) {
            return $response;
        }

        try {
            $contentType = $response->headers->get('Content-Type', '');
            if (!str_contains($contentType, 'text/html')) {
                return $response;
            }

            $meta = $this->resolveMeta($request);
            if (!$meta) {
                return $response;
            }

            $html = $response->getContent();
            if (!$html || !str_contains($html, '</head>')) {
                return $response;
            }

            // Admin sayfaları için noindex
            $path = $request->path();
            if (str_starts_with($path, 'admin') || str_starts_with($path, 'dashboard') || str_starts_with($path, 'profile')) {
                $noindexTag = "\n    <meta name=\"robots\" content=\"noindex,nofollow\" />";
                $html = str_replace('</head>', $noindexTag . "\n</head>", $html);
                $response->setContent($html);
                return $response;
            }

            $injection = $this->buildMetaTags($meta);
            $html = str_replace('</head>', $injection . '</head>', $html);
            $response->setContent($html);

            // Cache headers for better crawl efficiency
            if (empty($meta['noindex'])) {
                $response->headers->set('X-Robots-Tag', 'index,follow');
            }
        } catch (\Exception $e) {
            // SEO meta injection hatası sayfayı kırmasın
        }

        return $response;
    }

    private function resolveMeta(Request $request): ?array
    {
        $path = $request->path();
        $segments = explode('/', $path);

        // Ana sayfa
        if ($path === '/' || $path === '') {
            return [
                'title' => 'Saatlik İş İlanları | Günlük & Part-Time İş Fırsatları',
                'description' => 'Saatlik, part-time ve günlük iş ilanlarını keşfedin. Konumunuza yakın iş fırsatlarına hemen başvurun. Türkiye geneli güncel ilanlar burada!',
                'canonical' => self::SITE_URL . '/',
                'keywords' => 'saatlik iş, saatlik iş ilanları, part time iş, yarı zamanlı iş, günlük iş, esnek çalışma, iş ara, iş bul, personel arayan',
                'og_type' => 'website',
                'organization' => true,
            ];
        }

        // SEO temiz URL: Şehir + İlçe bazlı iş ilanları (/istanbul-is-ilanlari/beykoz-ilcesi)
        if (preg_match('/^([a-z]+)-is-ilanlari\/([a-z-]+)-ilcesi$/', $path, $matches)) {
            $citySlug = $matches[1];
            $districtSlug = $matches[2];
            $city = \App\Http\Controllers\JobController::cityFromSlug($citySlug);
            if ($city) {
                $districtName = mb_convert_case(str_replace('-', ' ', $districtSlug), MB_CASE_TITLE, 'UTF-8');
                return [
                    'title' => "{$districtName}, {$city} İş İlanları | Saatlik & Part-Time İş Fırsatları - Saatlik İş",
                    'description' => "{$city} {$districtName} iş ilanları. {$districtName} ilçesinde saatlik, part-time ve günlük iş fırsatlarını keşfet. Hemen başvur, bugün işe başla!",
                    'canonical' => self::SITE_URL . "/{$citySlug}-is-ilanlari/{$districtSlug}-ilcesi",
                    'keywords' => "{$districtName} iş ilanları, {$city} {$districtName} saatlik iş, {$districtName} part time iş, {$districtName} günlük iş, {$city} iş ilanları",
                    'og_type' => 'website',
                    'breadcrumbs' => [
                        ['name' => 'Ana Sayfa', 'url' => '/'],
                        ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                        ['name' => "{$city} İş İlanları", 'url' => "/{$citySlug}-is-ilanlari"],
                        ['name' => "{$districtName} İş İlanları", 'url' => "/{$citySlug}-is-ilanlari/{$districtSlug}-ilcesi"],
                    ],
                ];
            }
        }

        // SEO temiz URL: Şehir + Kategori bazlı iş ilanları (/istanbul-is-ilanlari/restoran)
        $categorySeoMap = [
            'restoran' => 'Restoran & Cafe', 'depo-lojistik' => 'Depo & Lojistik',
            'kurye-dagitim' => 'Kurye & Dağıtım', 'magaza-satis' => 'Mağaza & Satış',
            'etkinlik-fuar' => 'Etkinlik & Fuar', 'gida-mutfak' => 'Gıda & Mutfak',
            'konaklama-turizm' => 'Konaklama & Turizm', 'ofis-yonetim' => 'Ofis & Yönetim',
            'temizlik' => 'Temizlik', 'insaat' => 'İnşaat', 'egitim' => 'Eğitim',
            'hizmet' => 'Hizmet', 'teknoloji' => 'Teknoloji', 'saglik' => 'Sağlık',
            'pazarlama' => 'Pazarlama',
        ];
        if (preg_match('/^([a-z]+)-is-ilanlari\/([a-z-]+)$/', $path, $matches)) {
            $citySlug = $matches[1];
            $catSlug = $matches[2];
            $city = \App\Http\Controllers\JobController::cityFromSlug($citySlug);
            if ($city && isset($categorySeoMap[$catSlug])) {
                $catLabel = $categorySeoMap[$catSlug];
                return [
                    'title' => "{$city} {$catLabel} İş İlanları | Saatlik & Part-Time - Saatlik İş",
                    'description' => "{$city} {$catLabel} iş ilanları. {$city}'de {$catLabel} alanında saatlik, part-time ve günlük iş fırsatları. Hemen başvur!",
                    'canonical' => self::SITE_URL . "/{$citySlug}-is-ilanlari/{$catSlug}",
                    'keywords' => "{$city} {$catLabel} iş ilanları, {$city} {$catLabel} saatlik iş, {$catLabel} part time iş, {$city} iş ilanları",
                    'og_type' => 'website',
                    'breadcrumbs' => [
                        ['name' => 'Ana Sayfa', 'url' => '/'],
                        ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                        ['name' => "{$city} İş İlanları", 'url' => "/{$citySlug}-is-ilanlari"],
                        ['name' => "{$city} {$catLabel}", 'url' => "/{$citySlug}-is-ilanlari/{$catSlug}"],
                    ],
                ];
            }
        }

        // SEO temiz URL: Şehir bazlı iş ilanları (/istanbul-is-ilanlari)
        if (preg_match('/^([a-z]+)-is-ilanlari$/', $path, $matches)) {
            $citySlug = $matches[1];
            $city = \App\Http\Controllers\JobController::cityFromSlug($citySlug);
            if ($city) {
                return [
                    'title' => "{$city} İş İlanları | {$city} Saatlik & Part-Time İş Fırsatları - Saatlik İş",
                    'description' => "{$city} iş ilanları. {$city}'de saatlik, part-time ve günlük iş fırsatlarını keşfet. Restoran, depo, kurye ve daha fazlası. Hemen başvur, bugün işe başla!",
                    'canonical' => self::SITE_URL . "/{$citySlug}-is-ilanlari",
                    'keywords' => "{$city} iş ilanları, {$city} saatlik iş, {$city} part time iş, {$city} günlük iş, {$city} garson ilanları, {$city} kurye ilanları",
                    'og_type' => 'website',
                    'breadcrumbs' => [
                        ['name' => 'Ana Sayfa', 'url' => '/'],
                        ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                        ['name' => "{$city} İş İlanları", 'url' => "/{$citySlug}-is-ilanlari"],
                    ],
                ];
            }
        }

        // SEO temiz URL: Kategori bazlı iş ilanları (/restoran-ilanlari)
        $categorySlugMap = [
            'restoran' => 'Restoran & Cafe', 'depo-lojistik' => 'Depo & Lojistik',
            'kurye-dagitim' => 'Kurye & Dağıtım', 'magaza-satis' => 'Mağaza & Satış',
            'etkinlik-fuar' => 'Etkinlik & Fuar', 'gida-mutfak' => 'Gıda & Mutfak',
            'konaklama-turizm' => 'Konaklama & Turizm', 'ofis-yonetim' => 'Ofis & Yönetim',
            'temizlik' => 'Temizlik', 'insaat' => 'İnşaat', 'egitim' => 'Eğitim',
            'hizmet' => 'Hizmet', 'teknoloji' => 'Teknoloji', 'saglik' => 'Sağlık',
            'pazarlama' => 'Pazarlama',
        ];
        if (preg_match('/^([a-z-]+)-ilanlari$/', $path, $matches)) {
            $catSlug = $matches[1];
            if (isset($categorySlugMap[$catSlug])) {
                $catLabel = $categorySlugMap[$catSlug];
                return [
                    'title' => "{$catLabel} İş İlanları | Saatlik {$catLabel} İşleri - Saatlik İş",
                    'description' => "{$catLabel} saatlik iş ilanları. Türkiye genelinde {$catLabel} alanında part-time ve günlük iş fırsatları. Hemen başvur!",
                    'canonical' => self::SITE_URL . "/{$catSlug}-ilanlari",
                    'keywords' => "{$catLabel} iş ilanları, {$catLabel} saatlik iş, {$catLabel} part time iş, {$catLabel} personel arayan",
                    'og_type' => 'website',
                    'breadcrumbs' => [
                        ['name' => 'Ana Sayfa', 'url' => '/'],
                        ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                        ['name' => "{$catLabel} İlanları", 'url' => "/{$catSlug}-ilanlari"],
                    ],
                ];
            }
        }

        // SEO temiz URL: Pozisyon bazlı (/pozisyon/garson)
        if ($segments[0] === 'pozisyon' && isset($segments[1])) {
            $posSlug = $segments[1];
            $posName = mb_convert_case(str_replace('-', ' ', $posSlug), MB_CASE_TITLE, 'UTF-8');
            return [
                'title' => "{$posName} İş İlanları | Saatlik {$posName} İşleri - Saatlik İş",
                'description' => "{$posName} saatlik iş ilanları. Türkiye genelinde {$posName} pozisyonunda part-time ve günlük iş fırsatları. Hemen başvur!",
                'canonical' => self::SITE_URL . "/pozisyon/{$posSlug}",
                'keywords' => "{$posName} iş ilanları, {$posName} saatlik iş, {$posName} part time iş, {$posName} arayan",
                'og_type' => 'website',
                'breadcrumbs' => [
                    ['name' => 'Ana Sayfa', 'url' => '/'],
                    ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                    ['name' => "{$posName} İlanları", 'url' => "/pozisyon/{$posSlug}"],
                ],
            ];
        }

        // SEO-friendly ilan detay URL: /ilanlar/{brand}/{title-slug-ID}
        if ($segments[0] === 'ilanlar' && count($segments) === 3) {
            $titleSlug = $segments[2];
            if (preg_match('/-(\d+)$/', $titleSlug, $matches)) {
                $selected = $matches[1];
                $jobTitle = '';
                $jobCity = '';
                $jobCompany = '';
                $jobWage = null;
                $jobData = null;
                try {
                    $apiData = \Illuminate\Support\Facades\Cache::remember('sitemap_jobs', 3600, function() {
                        $response = \Illuminate\Support\Facades\Http::timeout(5)->get('https://panel.saatlikis.tr/api/jobs');
                        return $response->successful() ? $response->json() : null;
                    });
                    if ($apiData && isset($apiData['data'])) {
                        $job = collect($apiData['data'])->firstWhere('id', (int)$selected);
                        if ($job) {
                            $jobTitle = $job['title'] ?? '';
                            $jobCity = $job['city_name'] ?? '';
                            $jobCompany = $job['employer_name'] ?? '';
                            $jobWage = $job['hourly_rate'] ?? null;
                            $jobData = $job;
                        }
                    }
                } catch (\Exception $e) {}

                // API başarısız olsa bile slug'dan temel meta oluştur
                if (!$jobTitle) {
                    $titleFromSlug = ucwords(str_replace('-', ' ', preg_replace('/-\d+$/', '', $titleSlug)));
                    $brandFromSlug = ucwords(str_replace('-', ' ', $segments[1]));
                    $jobTitle = $titleFromSlug;
                    $jobCompany = $brandFromSlug;
                }

                $wageText = $jobWage ? " Saatlik ₺{$jobWage}." : '';
                $meta = [
                    'title' => $jobCity
                        ? "{$jobTitle} | {$jobCity} - Saatlik İş"
                        : "{$jobTitle} İş İlanı | Saatlik İş",
                    'description' => $jobCompany
                        ? "{$jobCompany} - {$jobTitle} pozisyonu.{$wageText} Hemen başvur, bugün işe başla!"
                        : "{$jobTitle} saatlik iş ilanı. Part-time ve günlük çalışma fırsatı. Hemen başvur!",
                    'canonical' => self::SITE_URL . "/{$path}",
                    'keywords' => "{$jobTitle}, {$jobCity} iş ilanları, saatlik iş, part time iş, {$jobCompany}",
                    'og_type' => 'website',
                    'breadcrumbs' => [
                        ['name' => 'Ana Sayfa', 'url' => '/'],
                        ['name' => 'İş İlanları', 'url' => '/ilanlar'],
                        ['name' => "{$jobTitle}", 'url' => "/{$path}"],
                    ],
                ];

                if ($jobData) {
                    $meta['jobPosting'] = $this->buildJobPostingSchema($jobData);
                    if ($this->isJobExpired($jobData)) {
                        $meta['noindex'] = true;
                    }
                }

                return $meta;
            }
        }

        // İlanlar listesi
        if ($path === 'ilanlar') {
            $city = $request->query('city', '');
            $category = $request->query('category', '');
            $search = $request->query('search', '');
            $selected = $request->query('selected', '');

            // "null"/"undefined" string temizliği
            if ($city === 'null' || $city === 'undefined') $city = '';
            if ($category === 'null' || $category === 'undefined') $category = '';
            if ($search === 'null' || $search === 'undefined') $search = '';
            if ($selected === 'null' || $selected === 'undefined') $selected = '';

            // Seçili ilan varsa özel SEO meta oluştur
            if ($selected) {
                $jobTitle = '';
                $jobCity = '';
                $jobCompany = '';
                $jobWage = null;
                $jobData = null;
                try {
                    $apiData = \Illuminate\Support\Facades\Cache::remember('sitemap_jobs', 3600, function() {
                        $response = \Illuminate\Support\Facades\Http::timeout(5)->get('https://panel.saatlikis.tr/api/jobs');
                        return $response->successful() ? $response->json() : null;
                    });
                    if ($apiData && isset($apiData['data'])) {
                        $job = collect($apiData['data'])->firstWhere('id', (int)$selected);
                        if ($job) {
                            $jobTitle = $job['title'] ?? '';
                            $jobCity = $job['city_name'] ?? '';
                            $jobCompany = $job['employer_name'] ?? '';
                            $jobWage = $job['hourly_rate'] ?? null;
                            $jobData = $job;
                        }
                    }
                } catch (\Exception $e) {}

                if ($jobTitle) {
                    $wageText = $jobWage ? " Saatlik ₺{$jobWage}." : '';
                    $brandSlug = \Illuminate\Support\Str::slug($jobCompany ?: 'firma') ?: 'firma';
                    $titleSlug = \Illuminate\Support\Str::slug($jobTitle ?: 'ilan') ?: 'ilan';
                    $canonicalUrl = self::SITE_URL . "/ilanlar/{$brandSlug}/{$titleSlug}-{$selected}";
                    $meta = [
                        'title' => "{$jobTitle} | {$jobCity} - Saatlik İş",
                        'description' => "{$jobCompany} - {$jobTitle} pozisyonu, {$jobCity}.{$wageText} Hemen başvur!",
                        'canonical' => $canonicalUrl,
                        'keywords' => "{$jobTitle}, {$jobCity} iş ilanları, saatlik iş, part time iş, {$jobCompany}",
                        'og_type' => 'website',
                    ];

                    // JobPosting schema ekle
                    if ($jobData) {
                        $meta['jobPosting'] = $this->buildJobPostingSchema($jobData);
                        if ($this->isJobExpired($jobData)) {
                            $meta['noindex'] = true;
                        }
                    }

                    return $meta;
                }
            }

            $categoryTranslations = [
                'warehouse' => 'Depo & Lojistik', 'restaurant' => 'Restoran & Cafe', 'delivery' => 'Kurye & Dağıtım',
                'tech' => 'Teknoloji', 'retail' => 'Mağaza & Satış', 'event' => 'Etkinlik & Fuar', 'service' => 'Hizmet',
                'cleaning' => 'Temizlik', 'construction' => 'İnşaat', 'food' => 'Gıda & Mutfak', 'office' => 'Ofis & Yönetim',
                'hospitality' => 'Konaklama & Turizm', 'healthcare' => 'Sağlık', 'education' => 'Eğitim',
                'marketing' => 'Pazarlama', 'sales' => 'Satış',
            ];
            $categoryLabel = $categoryTranslations[$category] ?? ucfirst($category);

            // Dinamik title oluştur
            if ($city && $category) {
                $title = "{$city} {$categoryLabel} İş İlanları | Saatlik İş";
                $desc = "{$city} {$categoryLabel} iş ilanları. {$city}'de {$categoryLabel} alanında saatlik ve part-time iş fırsatları. Hemen başvur!";
            } elseif ($city) {
                $title = "{$city} Saatlik İş İlanları | Part-Time İş Fırsatları - Saatlik İş";
                $desc = "{$city} saatlik iş ilanları. {$city}'de part-time, yarı zamanlı ve günlük iş fırsatları. Hemen başvur, bugün işe başla!";
            } elseif ($category) {
                $title = "{$categoryLabel} Saatlik İş İlanları | Türkiye Geneli - Saatlik İş";
                $desc = "{$categoryLabel} saatlik iş ilanları. Türkiye genelinde {$categoryLabel} alanında part-time ve günlük iş fırsatları. Hemen başvur!";
            } elseif ($search) {
                $title = "{$search} İş İlanları | Saatlik İş Ara - Saatlik İş";
                $desc = "{$search} ile ilgili saatlik iş ilanları. Türkiye genelinde {$search} pozisyonunda part-time iş fırsatları.";
            } else {
                $title = "Saatlik İş İlanları | Türkiye'nin En Büyük Part-Time İş Platformu - Saatlik İş";
                $desc = "Türkiye'nin en büyük saatlik iş platformu. Binlerce part-time, yarı zamanlı ve günlük iş ilanı. İstanbul, Ankara, İzmir ve tüm Türkiye'de iş fırsatları.";
            }

            // Canonical URL oluştur - slug bazlı
            $canonical = self::SITE_URL . '/ilanlar';
            if ($city && !$category && !$search) {
                $citySlug = \App\Http\Controllers\JobController::cityToSlug($city);
                $canonical = self::SITE_URL . "/{$citySlug}-is-ilanlari";
            } elseif ($category && !$city && !$search) {
                $categorySlugs = [
                    'warehouse' => 'depo-lojistik', 'restaurant' => 'restoran', 'delivery' => 'kurye-dagitim',
                    'tech' => 'teknoloji', 'retail' => 'magaza-satis', 'event' => 'etkinlik-fuar',
                    'cleaning' => 'temizlik', 'construction' => 'insaat', 'food' => 'gida-mutfak',
                    'office' => 'ofis-yonetim', 'hospitality' => 'konaklama-turizm', 'healthcare' => 'saglik',
                    'education' => 'egitim', 'service' => 'hizmet', 'marketing' => 'pazarlama',
                ];
                if (isset($categorySlugs[$category])) {
                    $canonical = self::SITE_URL . "/{$categorySlugs[$category]}-ilanlari";
                }
            } elseif ($search && !$city && !$category) {
                $searchSlug = \Illuminate\Support\Str::slug($search);
                $canonical = self::SITE_URL . "/pozisyon/{$searchSlug}";
            } elseif ($city) {
                $citySlug = \App\Http\Controllers\JobController::cityToSlug($city);
                if ($category) {
                    $catSlug = \App\Http\Controllers\JobController::categoryToSlug($category);
                    if ($catSlug) {
                        $canonical = self::SITE_URL . "/{$citySlug}-is-ilanlari/{$catSlug}";
                    } else {
                        $canonical = self::SITE_URL . "/{$citySlug}-is-ilanlari";
                    }
                } else {
                    $params = [];
                    if ($search) $params[] = "search={$search}";
                    $canonical = self::SITE_URL . "/{$citySlug}-is-ilanlari" . (!empty($params) ? '?' . implode('&', $params) : '');
                }
            }

            // Keywords oluştur
            $kw = "saatlik iş ilanları, part time iş, yarı zamanlı iş";
            if ($city) $kw .= ", {$city} iş ilanları, {$city} part time iş";
            if ($category) $kw .= ", {$categoryLabel} iş ilanları, {$categoryLabel} saatlik iş";
            if ($search) $kw .= ", {$search} iş ilanları, {$search} saatlik iş";
            $kw .= ", günlük iş, esnek çalışma";

            // Sayfalama parametresi varsa canonical'a ekle
            $page = (int)$request->query('page', 1);
            if ($page > 1) {
                $canonical .= (str_contains($canonical, '?') ? '&' : '?') . 'page=' . $page;
            }

            $result = [
                'title' => $title,
                'description' => $desc,
                'canonical' => $canonical,
                'keywords' => $kw,
                'og_type' => 'website',
            ];

            // Sayfa 2+ için noindex (duplicate content önleme)
            if ($page > 1) {
                $result['noindex'] = true;
            }

            // Filtreli sayfalar için noindex (çok fazla kombinasyon)
            $hasFilters = $request->filled('district') || $request->filled('wage') || $request->filled('urgent') || $request->filled('type');
            if ($hasFilters) {
                $result['noindex'] = true;
            }

            // Pagination prev/next bilgisi ekle
            if ($page > 0) {
                $result['pagination'] = [
                    'current_page' => $page,
                    'last_page' => 0, // Middleware'de toplam sayfa bilinmiyor, ama prev/next için yeterli
                    'base_url' => preg_replace('/[?&]page=\d+/', '', $canonical),
                ];
            }

            return $result;
        }

        // Blog listesi
        if ($path === 'blog') {
            return [
                'title' => 'Saatlik İş Blog | Kariyer Rehberi, İş Arama Tüyoları - Saatlik İş',
                'description' => 'Saatlik iş arama rehberi, part-time çalışma ipuçları, kariyer tavsiyeleri ve iş dünyası haberleri. Uzman yazarlardan güncel içerikler.',
                'canonical' => self::SITE_URL . '/blog',
                'keywords' => 'saatlik iş blog, kariyer rehberi, part time iş ipuçları, iş arama tüyoları, yarı zamanlı çalışma, iş dünyası haberleri',
                'og_type' => 'website',
            ];
        }

        // Blog etiket sayfası
        if ($segments[0] === 'blog' && isset($segments[1]) && $segments[1] === 'etiket' && isset($segments[2])) {
            $tagSlug = $segments[2];
            $tagReadable = ucwords(str_replace('-', ' ', $tagSlug));
            return [
                'title' => $tagReadable . ' Hakkında Yazılar | Saatlik İş Blog',
                'description' => $tagReadable . ' ile ilgili blog yazıları. Saatlik iş, kariyer rehberi ve iş dünyası hakkında güncel içerikler.',
                'canonical' => self::SITE_URL . '/blog/etiket/' . $tagSlug,
                'keywords' => $tagReadable . ', saatlik iş, kariyer, part time iş, blog',
                'og_type' => 'website',
                'breadcrumbs' => [
                    ['name' => 'Ana Sayfa', 'url' => '/'],
                    ['name' => 'Blog', 'url' => '/blog'],
                    ['name' => $tagReadable, 'url' => '/blog/etiket/' . $tagSlug],
                ],
            ];
        }

        // Blog yazısı detay
        if ($segments[0] === 'blog' && isset($segments[1])) {
            $slug = $segments[1];
            $title = ucwords(str_replace('-', ' ', $slug)) . ' | Saatlik İş Blog';
            $desc = self::DEFAULT_DESC;
            $image = self::DEFAULT_IMAGE;

            try {
                $post = \App\Models\BlogPost::where('slug', $slug)
                    ->where('is_published', true)
                    ->first();
                if ($post) {
                    $title = ($post->seo_title ?: $post->title) . ' | Saatlik İş Blog';
                    $desc = $post->seo_description ?: $post->excerpt ?: self::DEFAULT_DESC;
                    if ($post->image && trim($post->image) !== '') {
                        $image = str_starts_with($post->image, 'http') ? $post->image : self::SITE_URL . $post->image;
                    }
                    $articleData = [
                        'title' => $post->title,
                        'excerpt' => $post->excerpt,
                        'image' => $image,
                        'published_at' => $post->published_at,
                        'updated_at' => $post->updated_at,
                        'author' => $post->author ?? 'Saatlik İş Editör',
                        'category' => $post->category ?? null,
                        'word_count' => $post->content ? str_word_count(strip_tags($post->content)) : null,
                    ];
                }
            } catch (\Exception $e) {}

            return [
                'title' => $title,
                'description' => $desc,
                'canonical' => self::SITE_URL . '/blog/' . $slug,
                'keywords' => 'saatlik iş, kariyer, part time iş, iş arama, ' . str_replace('-', ', ', $slug),
                'og_type' => 'article',
                'og_image' => $image,
                'article' => $articleData ?? null,
                'breadcrumbs' => [
                    ['name' => 'Ana Sayfa', 'url' => '/'],
                    ['name' => 'Blog', 'url' => '/blog'],
                    ['name' => $title, 'url' => '/blog/' . $slug],
                ],
            ];
        }

        // Hakkımızda
        if ($path === 'hakkimizda') {
            return [
                'title' => "Hakkımızda | Türkiye'nin #1 Saatlik İş Platformu - Saatlik İş",
                'description' => "Saatlik İş, Türkiye'nin en büyük saatlik ve part-time iş platformu. İşverenler ve iş arayanları hızla buluşturuyoruz.",
                'canonical' => self::SITE_URL . '/hakkimizda',
                'keywords' => 'hakkımızda, saatlik iş platformu, part time iş, kariyer fırsatları, iş bulma, işbulsam',
                'og_type' => 'website',
                'organization' => true,
            ];
        }

        // SSS
        if ($path === 'sss') {
            return [
                'title' => 'Sıkça Sorulan Sorular | Saatlik İş Hakkında Merak Edilenler - Saatlik İş',
                'description' => 'Saatlik İş platformu hakkında en çok merak edilen sorular ve cevapları. İş arama, başvuru süreci, ücretlendirme ve güvenlik hakkında detaylı bilgi.',
                'canonical' => self::SITE_URL . '/sss',
                'keywords' => 'sss, sıkça sorulan sorular, saatlik iş sorular, iş bulma yardım, platform kullanımı, ücretlendirme',
                'og_type' => 'website',
                'faq' => true,
            ];
        }

        // Auth sayfaları - noindex
        if (in_array($path, ['login', 'register', 'forgot-password', 'reset-password'])) {
            return [
                'title' => match($path) {
                    'login' => 'Giriş Yap | Saatlik İş',
                    'register' => 'Kayıt Ol | Saatlik İş',
                    'forgot-password' => 'Şifremi Unuttum | Saatlik İş',
                    'reset-password' => 'Şifre Sıfırla | Saatlik İş',
                    default => 'Saatlik İş',
                },
                'description' => self::DEFAULT_DESC,
                'canonical' => self::SITE_URL . '/' . $path,
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // İletişim
        if ($path === 'iletisim') {
            return [
                'title' => 'Bize Ulaşın | Saatlik İş İletişim',
                'description' => 'Saatlik İş ile iletişime geçin. Sorularınız, önerileriniz veya iş birlikleri için ekibimiz size yardımcı olmaktan memnuniyet duyar.',
                'canonical' => self::SITE_URL . '/iletisim',
                'keywords' => 'iletişim, saatlik iş iletişim, bize ulaşın, destek, müşteri hizmetleri',
                'og_type' => 'website',
                'organization' => true,
            ];
        }

        // KVKK
        if ($path === 'kvkk') {
            return [
                'title' => 'KVKK Politikası | Kişisel Verilerin Korunması - Saatlik İş',
                'description' => 'Kişisel Verilerin Korunması Kanunu kapsamında haklarınız ve Saatlik İş olarak verilerinizi nasıl koruduğumuz hakkında detaylı bilgi.',
                'canonical' => self::SITE_URL . '/kvkk',
                'keywords' => 'kvkk, kişisel verilerin korunması, veri güvenliği, gizlilik',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Aydınlatma Metni
        if ($path === 'aydinlatma-metni') {
            return [
                'title' => 'Aydınlatma Metni | Kişisel Veri İşleme Bilgilendirmesi - Saatlik İş',
                'description' => 'Saatlik İş olarak kişisel verilerinizi hangi amaçlarla işlediğimizi ve bu verilerin güvenliğini nasıl sağladığımızı aydınlatma metnimizde bulabilirsiniz.',
                'canonical' => self::SITE_URL . '/aydinlatma-metni',
                'keywords' => 'aydınlatma metni, kvkk, kişisel veri işleme, veri sorumlusu',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Gizlilik Politikası
        if ($path === 'gizlilik-politikasi') {
            return [
                'title' => 'Gizlilik Politikası | Veri Koruma ve Güvenlik - Saatlik İş',
                'description' => 'Gizliliğiniz bizim için önemlidir. Verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında şeffaf bilgiler.',
                'canonical' => self::SITE_URL . '/gizlilik-politikasi',
                'keywords' => 'gizlilik politikası, veri koruma, veri güvenliği, kullanıcı gizliliği',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Çerez Politikası
        if ($path === 'cerez-politikasi') {
            return [
                'title' => 'Çerez Politikası | Çerez Kullanımı ve Tercihler - Saatlik İş',
                'description' => 'Çerez kullanımımız, türleri ve tercihlerinizi nasıl yönetebileceğiniz hakkında detaylı bilgilendirme.',
                'canonical' => self::SITE_URL . '/cerez-politikasi',
                'keywords' => 'çerez politikası, cookie policy, çerez kullanımı, çerez tercihleri',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Mesafeli Satış Sözleşmesi
        if ($path === 'mesafeli-satis-sozlesmesi') {
            return [
                'title' => 'Mesafeli Satış Sözleşmesi | Yasal Bilgilendirme - Saatlik İş',
                'description' => 'Saatlik İş mesafeli satış sözleşmesi. 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında hak ve yükümlülükleriniz.',
                'canonical' => self::SITE_URL . '/mesafeli-satis-sozlesmesi',
                'keywords' => 'mesafeli satış sözleşmesi, tüketici hakları, iade koşulları',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Teslimat ve İade
        if ($path === 'teslimat-iade') {
            return [
                'title' => 'Teslimat ve İade Şartları | Hizmet Koşulları - Saatlik İş',
                'description' => 'Saatlik İş teslimat ve iade şartları. Dijital hizmet teslimatı, iptal koşulları ve iade süreçleri hakkında detaylı bilgi.',
                'canonical' => self::SITE_URL . '/teslimat-iade',
                'keywords' => 'teslimat şartları, iade koşulları, dijital hizmet teslimatı',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // SSL Sertifikası
        if ($path === 'ssl-sertifikasi') {
            return [
                'title' => 'SSL Sertifikası ve Güvenlik | Veri Güvenliği - Saatlik İş',
                'description' => 'Saatlik İş 256-bit SSL şifreleme ile korunmaktadır. Güvenlik önlemlerimiz, veri koruma standartlarımız ve ödeme güvenliği hakkında bilgi.',
                'canonical' => self::SITE_URL . '/ssl-sertifikasi',
                'keywords' => 'ssl sertifikası, veri güvenliği, şifreleme, güvenli ödeme',
                'og_type' => 'website',
                'noindex' => true,
            ];
        }

        // Fallback: Tanınmayan sayfalar için varsayılan meta
        return [
            'title' => self::SITE_NAME . " | Türkiye'nin #1 Saatlik İş Platformu",
            'description' => self::DEFAULT_DESC,
            'canonical' => self::SITE_URL . '/' . $path,
            'og_type' => 'website',
        ];
    }

    private function buildMetaTags(array $meta): string
    {
        $title = htmlspecialchars($this->truncateTitle($meta['title'] ?? self::SITE_NAME), ENT_QUOTES);
        $desc = htmlspecialchars($this->truncateDescription($meta['description'] ?? self::DEFAULT_DESC), ENT_QUOTES);
        $canonical = htmlspecialchars($this->normalizeCanonical($meta['canonical'] ?? self::SITE_URL), ENT_QUOTES);
        $keywords = htmlspecialchars($meta['keywords'] ?? 'saatlik iş, part time iş, iş ilanları', ENT_QUOTES);
        $ogType = $meta['og_type'] ?? 'website';
        $ogImage = $meta['og_image'] ?? self::DEFAULT_IMAGE;
        $noindex = !empty($meta['noindex']);
        $robotsContent = $noindex
            ? 'noindex,nofollow'
            : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';

        // Breadcrumb schema
        $breadcrumbs = $meta['breadcrumbs'] ?? [];
        $breadcrumbJson = '';
        if (!empty($breadcrumbs)) {
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'BreadcrumbList',
                'itemListElement' => array_map(fn($b, $i) => [
                    '@type' => 'ListItem',
                    'position' => $i + 1,
                    'name' => $b['name'],
                    'item' => str_starts_with($b['url'], 'http') ? $b['url'] : self::SITE_URL . $b['url'],
                ], $breadcrumbs, array_keys($breadcrumbs))
            ];
            $breadcrumbJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // Article schema for blog posts
        $articleJson = '';
        if (!empty($meta['article'])) {
            $a = $meta['article'];
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'BlogPosting',
                'headline' => $a['title'] ?? $meta['title'],
                'description' => $a['excerpt'] ?? $meta['description'],
                'image' => $ogImage,
                'datePublished' => $a['published_at'] ?? '',
                'dateModified' => $a['updated_at'] ?? $a['published_at'] ?? '',
                'author' => ['@type' => 'Person', 'name' => $a['author'] ?? 'Saatlik İş Editör'],
                'publisher' => [
                    '@type' => 'Organization',
                    'name' => self::SITE_NAME,
                    'logo' => ['@type' => 'ImageObject', 'url' => self::SITE_URL . '/images/logo.png']
                ],
                'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $canonical],
            ];
            if (!empty($a['category'])) {
                $schema['articleSection'] = $a['category'];
            }
            if (!empty($a['word_count'])) {
                $schema['wordCount'] = $a['word_count'];
            }
            $articleJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // Organization schema
        $orgJson = '';
        if (!empty($meta['organization'])) {
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'Organization',
                'name' => 'Saatlik İş',
                'legalName' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
                'url' => self::SITE_URL,
                'logo' => self::SITE_URL . '/images/logo.png',
                'description' => "Türkiye'nin en büyük saatlik iş platformu. İşverenler ve iş arayanları hızla buluşturuyoruz.",
                'address' => ['@type' => 'PostalAddress', 'addressCountry' => 'TR'],
                'contactPoint' => [
                    '@type' => 'ContactPoint',
                    'contactType' => 'customer service',
                    'url' => self::SITE_URL . '/iletisim',
                    'availableLanguage' => 'Turkish',
                ],
            ];
            $orgJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // FAQPage schema (SSS sayfası için - veritabanından çek)
        $faqJson = '';
        if (!empty($meta['faq'])) {
            try {
                $faqItems = \App\Models\Faq::where('is_active', true)
                    ->orderBy('sort_order')
                    ->limit(10)
                    ->get()
                    ->map(fn($f) => [
                        '@type' => 'Question',
                        'name' => $f->question,
                        'acceptedAnswer' => ['@type' => 'Answer', 'text' => strip_tags($f->answer)],
                    ])
                    ->toArray();

                if (!empty($faqItems)) {
                    $schema = [
                        '@context' => 'https://schema.org',
                        '@type' => 'FAQPage',
                        'mainEntity' => $faqItems,
                    ];
                    $faqJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
                }
            } catch (\Exception $e) {
                // FAQ schema oluşturulamazsa sessizce devam et
            }
        }

        // WebSite + SearchAction schema (ana sayfa için)
        $websiteJson = '';
        if (!empty($meta['organization'])) {
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'WebSite',
                'name' => self::SITE_NAME,
                'url' => self::SITE_URL,
                'potentialAction' => [
                    '@type' => 'SearchAction',
                    'target' => ['@type' => 'EntryPoint', 'urlTemplate' => self::SITE_URL . '/ilanlar?search={search_term_string}'],
                    'query-input' => 'required name=search_term_string',
                ],
            ];
            $websiteJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // LocalBusiness schema (iletişim bilgileri olan sayfalar için)
        $localBusinessJson = '';
        if (!empty($meta['organization'])) {
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'LocalBusiness',
                'name' => self::SITE_NAME,
                'legalName' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
                'url' => self::SITE_URL,
                'logo' => self::SITE_URL . '/images/logo.png',
                'image' => self::SITE_URL . '/images/og-default.png',
                'description' => "Türkiye'nin en büyük saatlik iş platformu. İşverenler ve iş arayanları hızla buluşturuyoruz.",
                'telephone' => '+902167060560',
                'email' => 'bilgi@saatlikis.tr',
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => 'Atakent, Mithatpaşa Cd. No:116',
                    'addressLocality' => 'Ümraniye',
                    'addressRegion' => 'İstanbul',
                    'postalCode' => '34670',
                    'addressCountry' => 'TR',
                ],
                'geo' => [
                    '@type' => 'GeoCoordinates',
                    'latitude' => '41.0082',
                    'longitude' => '29.0784',
                ],
                'openingHoursSpecification' => [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    'opens' => '09:00',
                    'closes' => '18:00',
                ],
                'sameAs' => [
                    'https://www.instagram.com/saatlikis.tr/',
                    'https://www.youtube.com/@saatlikis',
                ],
            ];
            $localBusinessJson = '<script type="application/ld+json">' . json_encode($schema, JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // JobPosting schema
        $jobPostingJson = '';
        if (!empty($meta['jobPosting'])) {
            $jobPostingJson = '<script type="application/ld+json">' . json_encode($meta['jobPosting'], JSON_UNESCAPED_UNICODE) . '</script>';
        }

        // Pagination prev/next links
        $paginationLinks = $this->buildPaginationLinks($meta);

        return <<<HTML

    <!-- SEO Meta (Server-Side Injected for Google) -->
    <title>{$title}</title>
    <meta name="description" content="{$desc}" />
    <meta name="keywords" content="{$keywords}" />
    <link rel="canonical" href="{$canonical}" />
    <meta name="robots" content="{$robotsContent}" />
    <meta property="og:title" content="{$title}" />
    <meta property="og:description" content="{$desc}" />
    <meta property="og:url" content="{$canonical}" />
    <meta property="og:type" content="{$ogType}" />
    <meta property="og:image" content="{$ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="{$title}" />
    <meta name="twitter:title" content="{$title}" />
    <meta name="twitter:description" content="{$desc}" />
    <meta name="twitter:image" content="{$ogImage}" />
    <meta name="twitter:image:alt" content="{$title}" />
    {$paginationLinks}
    {$breadcrumbJson}
    {$articleJson}
    {$orgJson}
    {$faqJson}
    {$websiteJson}
    {$localBusinessJson}
    {$jobPostingJson}
HTML;
    }

    /**
     * Title'ı 70 karakterle sınırla (kelime sınırında kes)
     */
    private function truncateTitle(string $title): string
    {
        if (mb_strlen($title) <= 70) {
            return $title;
        }
        $truncated = mb_substr($title, 0, 70);
        $lastSpace = mb_strrpos($truncated, ' ');
        if ($lastSpace !== false && $lastSpace > 40) {
            $truncated = mb_substr($truncated, 0, $lastSpace);
        }
        return $truncated;
    }

    /**
     * Description'ı 170 karakterle sınırla (kelime sınırında kes)
     */
    private function truncateDescription(string $description): string
    {
        if (mb_strlen($description) <= 170) {
            return $description;
        }
        $truncated = mb_substr($description, 0, 170);
        $lastSpace = mb_strrpos($truncated, ' ');
        if ($lastSpace !== false && $lastSpace > 100) {
            $truncated = mb_substr($truncated, 0, $lastSpace);
        }
        return $truncated;
    }

    /**
     * Canonical URL'yi normalize et - trailing slash olmadan tutarlılık
     */
    private function normalizeCanonical(string $url): string
    {
        // Ana sayfa hariç trailing slash kaldır
        if ($url !== self::SITE_URL . '/' && str_ends_with($url, '/')) {
            $url = rtrim($url, '/');
        }
        return $url;
    }

    /**
     * Pagination prev/next link etiketlerini oluştur
     */
    private function buildPaginationLinks(array $meta): string
    {
        if (empty($meta['pagination'])) {
            return '';
        }

        $pagination = $meta['pagination'];
        $currentPage = $pagination['current_page'] ?? 1;
        $lastPage = $pagination['last_page'] ?? 1;
        $baseUrl = $pagination['base_url'] ?? '';

        if ($lastPage <= 1 || !$baseUrl) {
            return '';
        }

        $links = '';
        if ($currentPage > 1) {
            $prevPage = $currentPage - 1;
            $prevUrl = $prevPage === 1 ? $baseUrl : $baseUrl . '?page=' . $prevPage;
            $links .= '<link rel="prev" href="' . htmlspecialchars($prevUrl, ENT_QUOTES) . '" />' . "\n    ";
        }
        if ($currentPage < $lastPage) {
            $nextUrl = $baseUrl . '?page=' . ($currentPage + 1);
            $links .= '<link rel="next" href="' . htmlspecialchars($nextUrl, ENT_QUOTES) . '" />';
        }

        return $links;
    }

    /**
     * JobPosting JSON-LD yapılandırılmış veri oluştur
     */
    private function buildJobPostingSchema(array $job): array
    {
        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'JobPosting',
            'title' => $job['title'] ?? '',
            'description' => $job['description'] ?? $job['title'] ?? '',
            'datePosted' => $this->parseDate($job['created_at'] ?? null),
            'identifier' => [
                '@type' => 'PropertyValue',
                'name' => self::SITE_NAME,
                'value' => (string)($job['id'] ?? ''),
            ],
            'hiringOrganization' => [
                '@type' => 'Organization',
                'name' => $job['employer_brand_name'] ?? $job['employer_name'] ?? 'İşveren',
                'sameAs' => self::SITE_URL,
            ],
            'jobLocation' => [
                '@type' => 'Place',
                'address' => [
                    '@type' => 'PostalAddress',
                    'addressLocality' => $job['district_name'] ?? '',
                    'addressRegion' => $job['city_name'] ?? '',
                    'addressCountry' => 'TR',
                ],
            ],
            'employmentType' => $this->mapEmploymentType($job['category'] ?? ''),
        ];

        // Saatlik ücret varsa baseSalary ekle
        $hourlyRate = $job['hourly_rate'] ?? null;
        if ($hourlyRate && $hourlyRate > 0) {
            $schema['baseSalary'] = [
                '@type' => 'MonetaryAmount',
                'currency' => 'TRY',
                'value' => [
                    '@type' => 'QuantitativeValue',
                    'value' => $hourlyRate,
                    'unitText' => 'HOUR',
                ],
            ];
        }

        // Son başvuru tarihi varsa validThrough ekle
        $expiresAt = $job['expires_at'] ?? null;
        if ($expiresAt) {
            $schema['validThrough'] = $this->parseDate($expiresAt);
        }

        return $schema;
    }

    /**
     * İlanın süresi dolmuş mu kontrol et
     */
    private function isJobExpired(array $job): bool
    {
        $status = $job['status'] ?? null;
        if ($status && in_array(strtolower($status), ['expired', 'inactive', 'closed'])) {
            return true;
        }

        $expiresAt = $job['expires_at'] ?? null;
        if ($expiresAt) {
            try {
                return \Carbon\Carbon::parse($expiresAt)->isPast();
            } catch (\Exception $e) {
                return false;
            }
        }

        return false;
    }

    /**
     * Tarih string'ini ISO 8601 formatına çevir
     */
    private function parseDate(?string $date): string
    {
        if (!$date) {
            return now()->toAtomString();
        }
        try {
            return \Carbon\Carbon::parse($date)->toAtomString();
        } catch (\Exception $e) {
            return now()->toAtomString();
        }
    }

    /**
     * Kategoriyi Schema.org employmentType'a eşle
     */
    private function mapEmploymentType(string $category): string
    {
        return match (strtolower($category)) {
            'restaurant', 'food', 'event' => 'PART_TIME',
            'delivery', 'warehouse' => 'TEMPORARY',
            default => 'PART_TIME',
        };
    }
}
