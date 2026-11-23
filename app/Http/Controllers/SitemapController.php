<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use App\Models\BlogPost;

class SitemapController extends Controller
{
    public function index()
    {
        $now = now()->toAtomString();

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        
        // Homepage
        $xml .= $this->addUrl('/', 'daily', '1.0', $now);
        
        // Static pages
        $staticPages = [
            '/ilanlar' => ['hourly', '0.95'],
            '/blog' => ['daily', '0.85'],
            '/hakkimizda' => ['monthly', '0.65'],
            '/sss' => ['monthly', '0.6'],
            '/iletisim' => ['monthly', '0.55'],
            '/kvkk' => ['monthly', '0.3'],
            '/gizlilik-politikasi' => ['monthly', '0.3'],
            '/cerez-politikasi' => ['monthly', '0.3'],
            '/aydinlatma-metni' => ['monthly', '0.3'],
            '/mesafeli-satis-sozlesmesi' => ['monthly', '0.3'],
            '/teslimat-iade' => ['monthly', '0.3'],
            '/ssl-sertifikasi' => ['monthly', '0.3'],
        ];
        
        foreach ($staticPages as $url => $data) {
            $xml .= $this->addUrl($url, $data[0], $data[1], $now);
        }

        // Şehir bazlı iş ilanları sayfaları - TEMİZ URL'ler (yüksek SEO değeri)
        $allCitySlugs = \App\Http\Controllers\JobController::getAllCitySlugs();
        foreach ($allCitySlugs as $slug => $name) {
            $xml .= $this->addUrl("/{$slug}-is-ilanlari", 'daily', '0.85', $now);
        }

        // Kategori bazlı iş ilanları sayfaları - TEMİZ URL'ler
        $categories = [
            'restoran', 'depo-lojistik', 'kurye-dagitim', 'magaza-satis',
            'etkinlik-fuar', 'gida-mutfak', 'konaklama-turizm', 'ofis-yonetim',
            'temizlik', 'insaat', 'egitim', 'hizmet', 'teknoloji', 'saglik', 'pazarlama',
        ];
        foreach ($categories as $cat) {
            $xml .= $this->addUrl("/{$cat}-ilanlari", 'daily', '0.8', $now);
        }

        // Popüler pozisyon aramaları - TEMİZ URL'ler
        $positions = ['garson', 'kurye', 'kasa-sorumlusu', 'depo-gorevlisi', 'temizlik-gorevlisi', 'sofor', 'guvenlik-elemani', 'asci', 'promotor', 'reyon-gorevlisi', 'mutfak-komisi', 'hostes'];
        foreach ($positions as $pos) {
            $xml .= $this->addUrl("/pozisyon/{$pos}", 'daily', '0.75', $now);
        }
        
        // Blog posts
        $posts = BlogPost::published()->get();
        foreach ($posts as $post) {
            $xml .= $this->addUrl(
                "/blog/{$post->slug}", 
                'weekly', 
                '0.7',
                $post->updated_at->toAtomString()
            );
        }
        
        $xml .= '</urlset>';
        
        return response($xml, 200)
            ->header('Content-Type', 'application/xml')
            ->header('X-Robots-Tag', 'noindex');
    }

    /**
     * Sitemap Index - ana sitemap dosyası
     * İlan sayısı artarsa otomatik bölünme desteği
     */
    public function sitemapIndex()
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        $xml .= '<sitemap><loc>' . url('/sitemap-pages.xml') . '</loc><lastmod>' . now()->toAtomString() . '</lastmod></sitemap>';
        $xml .= '<sitemap><loc>' . url('/sitemap-districts.xml') . '</loc><lastmod>' . now()->toAtomString() . '</lastmod></sitemap>';
        $xml .= '<sitemap><loc>' . url('/sitemap-jobs.xml') . '</loc><lastmod>' . now()->toAtomString() . '</lastmod></sitemap>';
        $xml .= '<sitemap><loc>' . url('/sitemap-blog.xml') . '</loc><lastmod>' . now()->toAtomString() . '</lastmod></sitemap>';
        $xml .= '</sitemapindex>';

        return response($xml, 200)
            ->header('Content-Type', 'application/xml')
            ->header('X-Robots-Tag', 'noindex');
    }

    /**
     * Sitemap for static pages, cities, categories, positions, and city+district combos
     */
    public function sitemapPages()
    {
        $now = now()->toAtomString();
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        $xml .= $this->addUrl('/', 'daily', '1.0', $now);

        // Statik sayfalar için gerçek güncelleme tarihlerini kullan
        $staticPageDates = $this->getStaticPageLastModDates();
        $staticPages = [
            '/ilanlar' => ['hourly', '0.95'],
            '/blog' => ['daily', '0.85'],
            '/hakkimizda' => ['monthly', '0.65'],
            '/sss' => ['monthly', '0.6'],
            '/iletisim' => ['monthly', '0.55'],
        ];
        foreach ($staticPages as $url => $data) {
            $lastmod = $staticPageDates[$url] ?? $now;
            $xml .= $this->addUrl($url, $data[0], $data[1], $lastmod);
        }

        // Tüm 81 il - şehir bazlı sayfalar
        $allCitySlugs = \App\Http\Controllers\JobController::getAllCitySlugs();
        foreach ($allCitySlugs as $slug => $name) {
            $xml .= $this->addUrl("/{$slug}-is-ilanlari", 'daily', '0.85', $now);
        }

        // Kategori bazlı sayfalar
        $categories = [
            'restoran', 'depo-lojistik', 'kurye-dagitim', 'magaza-satis',
            'etkinlik-fuar', 'gida-mutfak', 'konaklama-turizm', 'ofis-yonetim',
            'temizlik', 'insaat', 'egitim', 'hizmet', 'teknoloji', 'saglik', 'pazarlama',
        ];
        foreach ($categories as $cat) {
            $xml .= $this->addUrl("/{$cat}-ilanlari", 'daily', '0.8', $now);
        }

        // Popüler pozisyonlar
        $positions = ['garson', 'kurye', 'kasa-sorumlusu', 'depo-gorevlisi', 'temizlik-gorevlisi', 'sofor', 'guvenlik-elemani', 'asci', 'promotor', 'reyon-gorevlisi', 'mutfak-komisi', 'hostes', 'vale-park', 'saha-elemani', 'kat-hizmetleri', 'bulasik-yetkilisi'];
        foreach ($positions as $pos) {
            $xml .= $this->addUrl("/pozisyon/{$pos}", 'daily', '0.75', $now);
        }

        // Büyük şehirler + kategori kombinasyonları
        $topCities = ['istanbul', 'ankara', 'izmir', 'bursa', 'antalya', 'adana', 'konya', 'gaziantep', 'kocaeli', 'mersin', 'diyarbakir', 'eskisehir', 'samsun', 'trabzon', 'kayseri', 'denizli', 'sakarya'];
        foreach ($topCities as $citySlug) {
            foreach ($categories as $cat) {
                $xml .= $this->addUrl("/{$citySlug}-is-ilanlari/{$cat}", 'daily', '0.7', $now);
            }
        }

        $xml .= '</urlset>';
        return response($xml, 200)->header('Content-Type', 'application/xml');
    }

    /**
     * Sitemap for city+district combinations (massive SEO index boost)
     */
    public function sitemapDistricts()
    {
        $now = now()->toAtomString();
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        $jobController = app(\App\Http\Controllers\JobController::class);
        $allCitySlugs = \App\Http\Controllers\JobController::getAllCitySlugs();

        foreach ($allCitySlugs as $citySlug => $cityName) {
            $districts = $jobController->getDistrictsPublic($cityName);
            foreach ($districts as $district) {
                $districtSlug = \Illuminate\Support\Str::slug($district);
                $xml .= $this->addUrl("/{$citySlug}-is-ilanlari/{$districtSlug}-ilcesi", 'daily', '0.75', $now);
            }
        }

        $xml .= '</urlset>';
        return response($xml, 200)->header('Content-Type', 'application/xml');
    }

    /**
     * Sitemap for job listings - each job opens in listings page with selected param
     * Yalnızca aktif ilanları içerir (expires_at gelecekte veya null, status active)
     */
    public function sitemapJobs()
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        $apiData = Cache::remember('sitemap_jobs', 3600, function() {
            try {
                $response = Http::timeout(5)->get('https://panel.saatlikis.tr/api/jobs');
                return $response->successful() ? $response->json() : null;
            } catch (\Exception $e) {
                return null;
            }
        });

        if ($apiData && isset($apiData['data'])) {
            $now = now();
            foreach ($apiData['data'] as $job) {
                // Süresi dolmuş veya inaktif ilanları sitemap'ten çıkar
                if ($this->isJobExpiredForSitemap($job, $now)) {
                    continue;
                }

                $brandSlug = \Illuminate\Support\Str::slug($job['employer_brand_name'] ?? $job['employer_name'] ?? 'firma') ?: 'firma';
                $titleSlug = \Illuminate\Support\Str::slug($job['title'] ?? 'ilan') ?: 'ilan';

                // lastmod: updated_at varsa onu, yoksa created_at kullan
                $lastmod = $job['updated_at'] ?? $job['created_at'] ?? now()->toAtomString();
                try {
                    $lastmod = \Carbon\Carbon::parse($lastmod)->toAtomString();
                } catch (\Exception $e) {
                    $lastmod = now()->toAtomString();
                }

                $xml .= $this->addUrl(
                    "/ilanlar/{$brandSlug}/{$titleSlug}-{$job['id']}",
                    'daily',
                    '0.7',
                    $lastmod
                );
            }
        }

        $xml .= '</urlset>';
        return response($xml, 200)->header('Content-Type', 'application/xml');
    }

    /**
     * İlanın sitemap'ten çıkarılıp çıkarılmayacağını kontrol eder
     */
    private function isJobExpiredForSitemap(array $job, $now): bool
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
     * Sitemap for blog posts and tag pages
     */
    public function sitemapBlog()
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        $posts = BlogPost::published()->get();
        foreach ($posts as $post) {
            $xml .= $this->addUrl("/blog/{$post->slug}", 'weekly', '0.7', $post->updated_at->toAtomString());
        }

        // Etiket sayfaları - temiz URL'ler
        $allTags = BlogPost::published()
            ->whereNotNull('tags')
            ->pluck('tags')
            ->flatten()
            ->unique()
            ->filter()
            ->values();

        foreach ($allTags as $tag) {
            $tagSlug = \Illuminate\Support\Str::slug($tag);
            if ($tagSlug) {
                $xml .= $this->addUrl("/blog/etiket/{$tagSlug}", 'weekly', '0.6', now()->toAtomString());
            }
        }

        $xml .= '</urlset>';
        return response($xml, 200)->header('Content-Type', 'application/xml');
    }
    
    /**
     * Statik sayfalar için gerçek güncelleme tarihlerini döndürür
     */
    private function getStaticPageLastModDates(): array
    {
        $dates = [];
        $now = now()->toAtomString();

        try {
            // Blog sayfası: en son yayınlanan blog yazısının tarihi
            $latestPost = BlogPost::published()->latest('published_at')->first();
            $dates['/blog'] = $latestPost ? $latestPost->updated_at->toAtomString() : $now;

            // SSS sayfası: en son güncellenen FAQ'nun tarihi
            $latestFaq = \App\Models\Faq::where('is_active', true)->latest('updated_at')->first();
            $dates['/sss'] = $latestFaq ? $latestFaq->updated_at->toAtomString() : $now;

            // PageContent tablosundan güncelleme tarihleri
            $pageContents = \App\Models\PageContent::whereIn('page_key', ['home', 'listings', 'about', 'contact'])
                ->latest('updated_at')
                ->get()
                ->keyBy('page_key');

            if (isset($pageContents['listings'])) {
                $dates['/ilanlar'] = $pageContents['listings']->updated_at->toAtomString();
            }
            if (isset($pageContents['about'])) {
                $dates['/hakkimizda'] = $pageContents['about']->updated_at->toAtomString();
            }
            if (isset($pageContents['contact'])) {
                $dates['/iletisim'] = $pageContents['contact']->updated_at->toAtomString();
            }
        } catch (\Exception $e) {
            // Hata durumunda boş dizi döndür, caller $now kullanacak
        }

        return $dates;
    }

    private function addUrl($loc, $changefreq, $priority, $lastmod = null)
    {
        $url = '<url>';
        $url .= '<loc>' . url($loc) . '</loc>';
        if ($lastmod) {
            $url .= '<lastmod>' . $lastmod . '</lastmod>';
        }
        $url .= '<changefreq>' . $changefreq . '</changefreq>';
        $url .= '<priority>' . $priority . '</priority>';
        $url .= '</url>';
        return $url;
    }
    
    public function robots()
    {
        $content = "User-agent: *\n";
        $content .= "Allow: /\n";
        $content .= "Allow: /ilanlar\n";
        $content .= "Allow: /blog\n";
        $content .= "Disallow: /admin/\n";
        $content .= "Disallow: /api/\n";
        $content .= "Disallow: /dashboard\n";
        $content .= "Disallow: /profile\n";
        $content .= "Disallow: /login\n";
        $content .= "Disallow: /register\n";
        $content .= "Disallow: /forgot-password\n";
        $content .= "Disallow: /reset-password\n";
        $content .= "Disallow: /kvkk\n";
        $content .= "Disallow: /aydinlatma-metni\n";
        $content .= "Disallow: /gizlilik-politikasi\n";
        $content .= "Disallow: /cerez-politikasi\n";
        $content .= "Disallow: /mesafeli-satis-sozlesmesi\n";
        $content .= "Disallow: /teslimat-iade\n";
        $content .= "Disallow: /ssl-sertifikasi\n";
        $content .= "Disallow: /kullanim-kosullari\n";
        $content .= "Disallow: /*?\$=*\n";
        $content .= "Disallow: /*?%24=*\n";
        $content .= "\n";
        // Gereksiz query parametrelerini temizle
        $content .= "Clean-param: utm_source&utm_medium&utm_campaign&utm_term&utm_content&fbclid&gclid&ref /\n";
        $content .= "\n";
        // Googlebot hariç diğer botlar için crawl-delay
        $content .= "User-agent: Bingbot\nCrawl-delay: 2\n\n";
        $content .= "User-agent: Yandex\nCrawl-delay: 3\n\n";
        $content .= "User-agent: Baiduspider\nCrawl-delay: 5\n\n";
        $content .= "Sitemap: " . url('/sitemap.xml') . "\n";
        $content .= "\n";
        // AI Bot blocking
        $aiBots = ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'anthropic-ai', 'Claude-Web', 'Meta-ExternalAgent', 'CCBot', 'PerplexityBot', 'cohere-ai', 'AI2Bot', 'Diffbot'];
        foreach ($aiBots as $bot) {
            $content .= "User-agent: {$bot}\nDisallow: /\n\n";
        }
        // SEO bot blocking
        $seoBots = ['AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'DataForSeoBot'];
        foreach ($seoBots as $bot) {
            $content .= "User-agent: {$bot}\nDisallow: /\n\n";
        }
        
        return response($content, 200)
            ->header('Content-Type', 'text/plain');
    }
}
