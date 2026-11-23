<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AdminAnalysisController extends Controller
{
    private function getOurSiteData()
    {
        return [
            'url' => 'https://saatlikis.tr',
            'title' => 'Saatlik İş - Part-Time İş İlanları ve Saatlik Çalışma Fırsatları',
            'description' => 'Türkiye\'nin en kapsamlı part-time iş ilanları platformu. Saatlik iş, yarı zamanlı çalışma ve esnek iş fırsatları.',
            'pages' => [
                '/' => 'Ana Sayfa',
                '/ilanlar' => 'İş İlanları',
                '/blog' => 'Blog',
                '/hakkimizda' => 'Hakkımızda',
                '/iletisim' => 'İletişim'
            ],
            'features' => [
                'PWA Desteği',
                'Mobil Uyumlu',
                'SEO Optimize',
                'Hızlı Yükleme',
                'Modern UI/UX',
                'AI Blog Sistemi',
                'Gelişmiş Filtreleme',
                'Konum Bazlı Arama'
            ]
        ];
    }

    public function index()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }
        
        return Inertia::render('Admin/Analysis/Competitor', [
            'ourSite' => $this->getOurSiteData()
        ]);
    }

    public function analyze(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }
        
        // Increase PHP execution time for AI analysis
        set_time_limit(120); // 2 minutes
        ini_set('max_execution_time', '120');
        
        $request->validate([
            'url' => 'required|string',
            'pages' => 'nullable|array',
            'deep_analysis' => 'nullable|boolean'
        ]);

        $url = $request->input('url');
        $pages = $request->input('pages', ['/']);
        $deepAnalysis = $request->input('deep_analysis', false);
        
        // Normalize URL
        if (!preg_match('/^https?:\/\//i', $url)) {
            $url = 'https://' . $url;
        }
        $url = rtrim($url, '/');
        
        Log::info("🚀 Starting DEEP analysis for: " . $url);
        
        try {
            // 1. HOMEPAGE ANALYSIS
            $homepageData = $this->analyzeUrl($url);
            
            // 2. MULTI-PAGE ANALYSIS (if requested)
            $pagesData = [];
            if ($deepAnalysis && !empty($pages)) {
                foreach ($pages as $page) {
                    $pageUrl = $url . $page;
                    Log::info("📄 Analyzing page: " . $pageUrl);
                    try {
                        $pagesData[$page] = $this->analyzeUrl($pageUrl);
                    } catch (\Exception $e) {
                        Log::warning("Failed to analyze page {$page}: " . $e->getMessage());
                        $pagesData[$page] = ['error' => $e->getMessage()];
                    }
                }
            }
            
            // 3. TECHNICAL SEO ANALYSIS
            $technicalSeo = $this->analyzeTechnicalSEO($homepageData['html'], $url);
            
            // 4. PERFORMANCE METRICS
            $performance = $this->analyzePerformance($homepageData['response']);
            
            // 5. SECURITY ANALYSIS
            $security = $this->analyzeSecurity($homepageData['response'], $url);
            
            // 6. CONTENT ANALYSIS
            $content = $this->analyzeContent($homepageData['html']);
            
            // 7. MOBILE COMPATIBILITY
            $mobile = $this->analyzeMobileCompatibility($homepageData['html']);
            
            // 8. SOCIAL MEDIA TAGS
            $social = $this->analyzeSocialTags($homepageData['html']);
            
            // 9. AI COMPREHENSIVE ANALYSIS
            $aiAnalysis = $this->getAIAnalysis([
                'url' => $url,
                'meta' => $homepageData['meta'],
                'technical' => $technicalSeo,
                'performance' => $performance,
                'security' => $security,
                'content' => $content,
                'mobile' => $mobile,
                'social' => $social,
                'pages' => $pagesData
            ]);
            
            // 10. COMPARISON WITH OUR SITE
            $ourSite = $this->getOurSiteData();
            $comparison = $this->compareWithOurSite($aiAnalysis, $ourSite);
            
            Log::info("✅ Analysis complete!");
            
            return back()->with('analysis', [
                'url' => $url,
                'timestamp' => now()->toIso8601String(),
                'meta' => $homepageData['meta'],
                'technical_seo' => $technicalSeo,
                'performance' => $performance,
                'security' => $security,
                'content' => $content,
                'mobile' => $mobile,
                'social' => $social,
                'pages' => $pagesData,
                'ai' => $aiAnalysis,
                'comparison' => $comparison,
                'our_site' => $ourSite
            ]);
            
        } catch (\Exception $e) {
            Log::error("❌ Analysis Error: " . $e->getMessage());
            return back()->with('error', 'Analiz başarısız: ' . $e->getMessage());
        }
    }

    private function analyzeUrl($url)
    {
        $response = Http::timeout(30)
            ->withHeaders([
                'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            ])
            ->get($url);
            
        if (!$response->successful()) {
            throw new \Exception("HTTP {$response->status()}: Siteye erişilemedi");
        }
        
        $html = $response->body();
        
        // Extract meta data
        preg_match('/<title[^>]*>(.*?)<\/title>/is', $html, $titleMatch);
        $title = isset($titleMatch[1]) ? trim($titleMatch[1]) : 'Başlık bulunamadı';
        
        preg_match('/<meta[^>]*name=["\']description["\'][^>]*content=["\'](.*?)["\']/is', $html, $descMatch);
        if (empty($descMatch)) {
            preg_match('/<meta[^>]*content=["\'](.*?)["\'][^>]*name=["\']description["\']/is', $html, $descMatch);
        }
        $description = isset($descMatch[1]) ? trim($descMatch[1]) : 'Açıklama bulunamadı';
        
        return [
            'response' => $response,
            'html' => $html,
            'meta' => compact('title', 'description')
        ];
    }

    private function analyzeTechnicalSEO($html, $url)
    {
        $seo = [
            'has_title' => preg_match('/<title/i', $html) > 0,
            'has_description' => preg_match('/<meta[^>]*name=["\']description["\']/i', $html) > 0,
            'has_keywords' => preg_match('/<meta[^>]*name=["\']keywords["\']/i', $html) > 0,
            'has_viewport' => preg_match('/<meta[^>]*name=["\']viewport["\']/i', $html) > 0,
            'has_canonical' => preg_match('/<link[^>]*rel=["\']canonical["\']/i', $html) > 0,
            'has_robots' => preg_match('/<meta[^>]*name=["\']robots["\']/i', $html) > 0,
            'has_h1' => preg_match('/<h1/i', $html) > 0,
            'h1_count' => preg_match_all('/<h1/i', $html),
            'h2_count' => preg_match_all('/<h2/i', $html),
            'h3_count' => preg_match_all('/<h3/i', $html),
            'has_alt_tags' => preg_match('/<img[^>]*alt=/i', $html) > 0,
            'image_count' => preg_match_all('/<img/i', $html),
            'has_schema' => preg_match('/<script[^>]*type=["\']application\/ld\+json["\']/i', $html) > 0,
            'has_sitemap_link' => preg_match('/sitemap\.xml/i', $html) > 0,
        ];
        
        // Calculate SEO score
        $score = 0;
        $score += $seo['has_title'] ? 10 : 0;
        $score += $seo['has_description'] ? 10 : 0;
        $score += $seo['has_viewport'] ? 10 : 0;
        $score += $seo['has_canonical'] ? 10 : 0;
        $score += $seo['has_h1'] && $seo['h1_count'] == 1 ? 10 : 0;
        $score += $seo['has_alt_tags'] ? 10 : 0;
        $score += $seo['has_schema'] ? 15 : 0;
        $score += $seo['has_robots'] ? 10 : 0;
        $score += $seo['h2_count'] > 0 ? 10 : 0;
        $score += $seo['has_sitemap_link'] ? 5 : 0;
        
        $seo['score'] = $score;
        $seo['max_score'] = 100;
        
        return $seo;
    }

    private function analyzePerformance($response)
    {
        $size = strlen($response->body());
        $time = $response->transferStats ? $response->transferStats->getTransferTime() : 0;
        
        return [
            'size_bytes' => $size,
            'size_kb' => round($size / 1024, 2),
            'size_mb' => round($size / 1024 / 1024, 2),
            'load_time' => round($time, 2),
            'speed_score' => $this->calculateSpeedScore($size, $time)
        ];
    }

    private function calculateSpeedScore($size, $time)
    {
        $score = 100;
        
        // Penalize for large size
        if ($size > 5000000) $score -= 30; // > 5MB
        elseif ($size > 3000000) $score -= 20; // > 3MB
        elseif ($size > 1000000) $score -= 10; // > 1MB
        
        // Penalize for slow load time
        if ($time > 5) $score -= 30;
        elseif ($time > 3) $score -= 20;
        elseif ($time > 2) $score -= 10;
        
        return max(0, $score);
    }

    private function analyzeSecurity($response, $url)
    {
        $headers = $response->headers();
        
        return [
            'https' => str_starts_with($url, 'https://'),
            'has_hsts' => isset($headers['Strict-Transport-Security']),
            'has_csp' => isset($headers['Content-Security-Policy']),
            'has_xframe' => isset($headers['X-Frame-Options']),
            'has_xss_protection' => isset($headers['X-XSS-Protection']),
            'has_content_type' => isset($headers['X-Content-Type-Options']),
            'security_score' => $this->calculateSecurityScore($headers, $url)
        ];
    }

    private function calculateSecurityScore($headers, $url)
    {
        $score = 0;
        $score += str_starts_with($url, 'https://') ? 40 : 0;
        $score += isset($headers['Strict-Transport-Security']) ? 15 : 0;
        $score += isset($headers['Content-Security-Policy']) ? 15 : 0;
        $score += isset($headers['X-Frame-Options']) ? 10 : 0;
        $score += isset($headers['X-XSS-Protection']) ? 10 : 0;
        $score += isset($headers['X-Content-Type-Options']) ? 10 : 0;
        
        return $score;
    }

    private function analyzeContent($html)
    {
        $text = strip_tags($html);
        $words = str_word_count($text);
        
        return [
            'word_count' => $words,
            'char_count' => strlen($text),
            'paragraph_count' => preg_match_all('/<p/i', $html),
            'link_count' => preg_match_all('/<a[^>]*href=/i', $html),
            'internal_links' => preg_match_all('/<a[^>]*href=["\'][^"\']*(?!http)/i', $html),
            'external_links' => preg_match_all('/<a[^>]*href=["\']https?:\/\//i', $html),
            'list_count' => preg_match_all('/<ul|<ol/i', $html),
            'readability_score' => $this->calculateReadabilityScore($words, $html)
        ];
    }

    private function calculateReadabilityScore($words, $html)
    {
        $score = 50; // Base score
        
        // Good word count
        if ($words > 300 && $words < 2000) $score += 20;
        elseif ($words > 2000) $score += 10;
        
        // Has headings
        if (preg_match('/<h2/i', $html)) $score += 10;
        if (preg_match('/<h3/i', $html)) $score += 10;
        
        // Has lists
        if (preg_match('/<ul|<ol/i', $html)) $score += 10;
        
        return min(100, $score);
    }

    private function analyzeMobileCompatibility($html)
    {
        return [
            'has_viewport' => preg_match('/<meta[^>]*name=["\']viewport["\']/i', $html) > 0,
            'has_responsive_images' => preg_match('/<img[^>]*srcset=/i', $html) > 0,
            'has_media_queries' => preg_match('/@media/i', $html) > 0,
            'mobile_score' => $this->calculateMobileScore($html)
        ];
    }

    private function calculateMobileScore($html)
    {
        $score = 0;
        $score += preg_match('/<meta[^>]*name=["\']viewport["\']/i', $html) ? 40 : 0;
        $score += preg_match('/<img[^>]*srcset=/i', $html) ? 30 : 0;
        $score += preg_match('/@media/i', $html) ? 30 : 0;
        
        return $score;
    }

    private function analyzeSocialTags($html)
    {
        return [
            'has_og_title' => preg_match('/<meta[^>]*property=["\']og:title["\']/i', $html) > 0,
            'has_og_description' => preg_match('/<meta[^>]*property=["\']og:description["\']/i', $html) > 0,
            'has_og_image' => preg_match('/<meta[^>]*property=["\']og:image["\']/i', $html) > 0,
            'has_og_url' => preg_match('/<meta[^>]*property=["\']og:url["\']/i', $html) > 0,
            'has_twitter_card' => preg_match('/<meta[^>]*name=["\']twitter:card["\']/i', $html) > 0,
            'has_twitter_title' => preg_match('/<meta[^>]*name=["\']twitter:title["\']/i', $html) > 0,
            'has_twitter_description' => preg_match('/<meta[^>]*name=["\']twitter:description["\']/i', $html) > 0,
            'has_twitter_image' => preg_match('/<meta[^>]*name=["\']twitter:image["\']/i', $html) > 0,
            'social_score' => $this->calculateSocialScore($html)
        ];
    }

    private function calculateSocialScore($html)
    {
        $score = 0;
        $score += preg_match('/<meta[^>]*property=["\']og:title["\']/i', $html) ? 15 : 0;
        $score += preg_match('/<meta[^>]*property=["\']og:description["\']/i', $html) ? 15 : 0;
        $score += preg_match('/<meta[^>]*property=["\']og:image["\']/i', $html) ? 20 : 0;
        $score += preg_match('/<meta[^>]*property=["\']og:url["\']/i', $html) ? 10 : 0;
        $score += preg_match('/<meta[^>]*name=["\']twitter:card["\']/i', $html) ? 15 : 0;
        $score += preg_match('/<meta[^>]*name=["\']twitter:image["\']/i', $html) ? 15 : 0;
        $score += preg_match('/<meta[^>]*name=["\']twitter:title["\']/i', $html) ? 5 : 0;
        $score += preg_match('/<meta[^>]*name=["\']twitter:description["\']/i', $html) ? 5 : 0;
        
        return $score;
    }

    private function getAIAnalysis($data)
    {
        $apiKey = config('services.openai.key');
        if (!$apiKey) {
            throw new \Exception('OpenAI API key not configured');
        }

        $prompt = "Sen UZMAN bir dijital pazarlama, SEO ve web analisti uzmanısın. Görevin: Rakip siteyi analiz edip SaatlikIs.tr ile DETAYLI, NET ve AÇIK karşılaştırma yapmak.

🎯 BİZİM SİTEMİZ (SaatlikIs.tr):
- Platform: Part-time ve saatlik iş ilanları
- Özellikler: PWA, Mobil uyumlu, AI Blog, Gelişmiş filtreleme, Konum bazlı arama
- Güçlü Yönler: Modern UI/UX, Hızlı, SEO optimize, Güvenli
- Hedef: Türkiye'nin en iyi part-time iş platformu

📊 RAKİP SİTE VERİLERİ:
URL: {$data['url']}
Başlık: {$data['meta']['title']}
Açıklama: {$data['meta']['description']}

📈 TEKNİK SKORLAR:
- SEO Skoru: {$data['technical']['score']}/100
  * Title Tag: " . ($data['technical']['has_title'] ? '✅ Var' : '❌ Yok') . "
  * Meta Description: " . ($data['technical']['has_description'] ? '✅ Var' : '❌ Yok') . "
  * H1 Sayısı: {$data['technical']['h1_count']} " . ($data['technical']['h1_count'] == 1 ? '✅' : '⚠️') . "
  * H2 Sayısı: {$data['technical']['h2_count']}
  * Schema Markup: " . ($data['technical']['has_schema'] ? '✅ Var' : '❌ Yok') . "
  * Canonical: " . ($data['technical']['has_canonical'] ? '✅ Var' : '❌ Yok') . "
  * Viewport: " . ($data['technical']['has_viewport'] ? '✅ Var' : '❌ Yok') . "
  * Alt Tags: " . ($data['technical']['has_alt_tags'] ? '✅ Var' : '❌ Yok') . "
  * Görsel Sayısı: {$data['technical']['image_count']}

⚡ PERFORMANS:
- Sayfa Boyutu: {$data['performance']['size_kb']} KB ({$data['performance']['size_mb']} MB)
- Yükleme Süresi: {$data['performance']['load_time']} saniye
- Hız Skoru: {$data['performance']['speed_score']}/100

🔒 GÜVENLİK:
- Güvenlik Skoru: {$data['security']['security_score']}/100
- HTTPS: " . ($data['security']['https'] ? '✅ Var' : '❌ YOK - KRİTİK!') . "
- HSTS: " . ($data['security']['has_hsts'] ? '✅ Var' : '❌ Yok') . "
- CSP: " . ($data['security']['has_csp'] ? '✅ Var' : '❌ Yok') . "
- X-Frame-Options: " . ($data['security']['has_xframe'] ? '✅ Var' : '❌ Yok') . "

📝 İÇERİK:
- Kelime Sayısı: {$data['content']['word_count']}
- Paragraf Sayısı: {$data['content']['paragraph_count']}
- Link Sayısı: {$data['content']['link_count']} (İç: {$data['content']['internal_links']}, Dış: {$data['content']['external_links']})
- Liste Sayısı: {$data['content']['list_count']}
- Okunabilirlik Skoru: {$data['content']['readability_score']}/100

📱 MOBİL UYUMLULUK:
- Mobil Skoru: {$data['mobile']['mobile_score']}/100
- Viewport: " . ($data['mobile']['has_viewport'] ? '✅ Var' : '❌ Yok') . "
- Responsive Images: " . ($data['mobile']['has_responsive_images'] ? '✅ Var' : '❌ Yok') . "
- Media Queries: " . ($data['mobile']['has_media_queries'] ? '✅ Var' : '❌ Yok') . "

📢 SOSYAL MEDYA:
- Sosyal Medya Skoru: {$data['social']['social_score']}/100
- OG Title: " . ($data['social']['has_og_title'] ? '✅' : '❌') . "
- OG Description: " . ($data['social']['has_og_description'] ? '✅' : '❌') . "
- OG Image: " . ($data['social']['has_og_image'] ? '✅' : '❌') . "
- Twitter Card: " . ($data['social']['has_twitter_card'] ? '✅' : '❌') . "

🎯 GÖREV: Aşağıdaki JSON formatında DETAYLI, NET ve AÇIK analiz döndür:

{
  \"overall_score\": 0-100,
  \"category_scores\": {
    \"seo\": 0-100,
    \"performance\": 0-100,
    \"security\": 0-100,
    \"content\": 0-100,
    \"mobile\": 0-100,
    \"ux\": 0-100
  },
  
  \"detailed_comparison\": {
    \"seo\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin SEO'da iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin SEO'da eksik kaldığı şeyler\"],
      \"our_strengths\": [\"Bizim SEO'da iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim SEO'da geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    },
    \"performance\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin performansta iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin performansta eksik kaldığı şeyler\"],
      \"our_strengths\": [\"Bizim performansta iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim performansta geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    },
    \"security\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin güvenlikte iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin güvenlikte eksik kaldığı şeyler - KRİTİK!\"],
      \"our_strengths\": [\"Bizim güvenlikte iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim güvenlikte geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    },
    \"content\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin içerikte iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin içerikte eksik kaldığı şeyler\"],
      \"our_strengths\": [\"Bizim içerikte iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim içerikte geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    },
    \"mobile\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin mobilde iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin mobilde eksik kaldığı şeyler\"],
      \"our_strengths\": [\"Bizim mobilde iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim mobilde geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    },
    \"ux\": {
      \"competitor_score\": 0-100,
      \"our_score\": 0-100,
      \"winner\": \"us\" veya \"competitor\",
      \"competitor_strengths\": [\"Rakibin UX'te iyi yaptığı şeyler\"],
      \"competitor_weaknesses\": [\"Rakibin UX'te eksik kaldığı şeyler\"],
      \"our_strengths\": [\"Bizim UX'te iyi yaptığımız şeyler\"],
      \"our_weaknesses\": [\"Bizim UX'te geliştirmemiz gerekenler\"],
      \"gap_analysis\": \"Aradaki fark ve önemi\"
    }
  },
  
  \"swot\": {
    \"competitor_strengths\": [\"Rakibin genel güçlü yönleri - DETAYLI\"],
    \"competitor_weaknesses\": [\"Rakibin genel zayıf yönleri - DETAYLI\"],
    \"our_opportunities\": [\"Rakibin zayıflıklarından yararlanabileceğimiz fırsatlar\"],
    \"threats_from_competitor\": [\"Rakibin güçlü yönlerinin bize tehdidi\"]
  },
  
  \"recommendations\": [
    {
      \"priority\": \"critical|high|medium|low\",
      \"category\": \"SEO|Performance|Security|Content|Mobile|UX\",
      \"title\": \"Kısa başlık\",
      \"action\": \"Ne yapılmalı - DETAYLI\",
      \"why\": \"Neden önemli\",
      \"impact\": \"Beklenen etki\",
      \"effort\": \"Gereken efor (kolay|orta|zor)\",
      \"timeline\": \"Tahmini süre\"
    }
  ],
  
  \"quick_wins\": [
    {
      \"title\": \"Hemen yapılabilecek iyileştirme\",
      \"description\": \"Detaylı açıklama\",
      \"impact\": \"Beklenen etki\",
      \"effort\": \"Gereken efor\"
    }
  ],
  
  \"long_term_strategy\": [
    {
      \"title\": \"Uzun vadeli strateji\",
      \"description\": \"Detaylı açıklama\",
      \"timeline\": \"3-6 ay\",
      \"expected_outcome\": \"Beklenen sonuç\"
    }
  ],
  
  \"executive_summary\": {
    \"overall_winner\": \"us\" veya \"competitor\" veya \"tie\",
    \"score_difference\": \"Puan farkı ve anlamı\",
    \"key_takeaways\": [\"En önemli 3-5 çıkarım\"],
    \"immediate_actions\": [\"Hemen yapılması gerekenler\"],
    \"competitive_advantage\": \"Bizim en büyük avantajımız\",
    \"biggest_threat\": \"Rakipten gelen en büyük tehdit\"
  }
}

ÖNEMLİ KURALLAR:
1. HER KATEGORİDE hem rakibin hem bizim güçlü/zayıf yönlerimizi DETAYLI yaz
2. SAYISAL skorları gerçekçi ver (yukarıdaki verilere göre)
3. \"winner\" alanını skorlara göre DOĞRU belirle
4. Gap analysis'te aradaki farkı NET açıkla
5. Önerileri ÖNCELİK sırasına göre sırala
6. AÇIK, NET, ANLAŞILIR Türkçe kullan
7. Teknik terimleri açıkla
8. DETAYLI ve UYGULANAB İLİR öneriler ver";

        try {
            Log::info("🤖 Calling OpenAI API for analysis...");
            
            $response = Http::timeout(100)
                ->connectTimeout(10)
                ->withToken($apiKey)
                ->post('https://api.openai.com/v1/chat/completions', [
                    'model' => 'gpt-4o',  // Upgraded to GPT-4O for better analysis
                    'messages' => [
                        ['role' => 'system', 'content' => 'Sen UZMAN bir SEO, performans ve dijital pazarlama analistisin. Rakip analizi yaparken DETAYLI, NET ve AÇIK karşılaştırmalar yaparsın. Her kategori için hem rakibin hem bizim güçlü/zayıf yönlerimizi belirtirsin. Sadece geçerli JSON döndürürsün.'],
                        ['role' => 'user', 'content' => $prompt]
                    ],
                    'response_format' => ['type' => 'json_object'],
                    'temperature' => 0.7
                ]);
            
            Log::info("✅ OpenAI API response received");

            if (!$response->successful()) {
                throw new \Exception("OpenAI API Error: " . $response->status());
            }

            $content = $response->json('choices.0.message.content');
            $analysis = json_decode($content, true);
            
            if (!$analysis) {
                throw new \Exception("Invalid JSON response from AI");
            }

            return $analysis;
            
        } catch (\Exception $e) {
            Log::error("AI Analysis Error: " . $e->getMessage());
            throw $e;
        }
    }

    private function compareWithOurSite($aiAnalysis, $ourSite)
    {
        $dc = $aiAnalysis['detailed_comparison'] ?? [];
        
        return [
            'winner_categories' => [
                'seo' => ($dc['seo']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
                'performance' => ($dc['performance']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
                'security' => ($dc['security']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
                'content' => ($dc['content']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
                'ux' => ($dc['ux']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
                'mobile' => ($dc['mobile']['winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
            ],
            'our_scores' => [
                'seo' => $dc['seo']['our_score'] ?? 90,
                'performance' => $dc['performance']['our_score'] ?? 88,
                'security' => $dc['security']['our_score'] ?? 92,
                'content' => $dc['content']['our_score'] ?? 85,
                'ux' => $dc['ux']['our_score'] ?? 88,
                'mobile' => $dc['mobile']['our_score'] ?? 90,
            ],
            'overall_winner' => ($aiAnalysis['executive_summary']['overall_winner'] ?? null) === 'competitor' ? 'competitor' : 'us',
            'score_difference' => $aiAnalysis['executive_summary']['score_difference'] ?? (90 - ($aiAnalysis['overall_score'] ?? 0)),
            'our_strengths' => $ourSite['features'],
            'areas_to_improve' => $aiAnalysis['quick_wins'] ?? []
        ];
    }
}
