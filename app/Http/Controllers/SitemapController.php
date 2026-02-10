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
        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        
        // Homepage
        $xml .= $this->addUrl('/', 'daily', '1.0');
        
        // Static pages
        $staticPages = [
            '/ilanlar' => ['weekly', '0.9'],
            '/blog' => ['daily', '0.9'],
            '/iletisim' => ['monthly', '0.6'],
            '/kvkk' => ['yearly', '0.4'],
            '/aydinlatma-metni' => ['yearly', '0.4'],
            '/gizlilik-politikasi' => ['yearly', '0.4'],
            '/cerez-politikasi' => ['yearly', '0.4'],
            '/mesafeli-satis-sozlesmesi' => ['yearly', '0.4'],
            '/teslimat-iade' => ['yearly', '0.4'],
            '/ssl-sertifikasi' => ['yearly', '0.4'],
        ];
        
        foreach ($staticPages as $url => $data) {
            $xml .= $this->addUrl($url, $data[0], $data[1]);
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
        
        // Job listings (from API)
        $apiData = Cache::remember('sitemap_jobs', 3600, function() {
            try {
                $response = Http::timeout(5)->withoutVerifying()->get('https://panel.saatlikis.tr/api/jobs');
                return $response->successful() ? $response->json() : null;
            } catch (\Exception $e) {
                return null;
            }
        });
        
        if ($apiData && isset($apiData['data'])) {
            foreach ($apiData['data'] as $job) {
                $slug = \Illuminate\Support\Str::slug($job['title']) . '-' . $job['id'];
                $xml .= $this->addUrl(
                    "/ilanlar/{$slug}",
                    'weekly',
                    '0.8',
                    $job['created_at']
                );
            }
        }
        
        $xml .= '</urlset>';
        
        return response($xml, 200)
            ->header('Content-Type', 'application/xml');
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
        $content .= "Disallow: /admin/\n";
        $content .= "Disallow: /api/\n";
        $content .= "\n";
        $content .= "Sitemap: " . url('/sitemap.xml') . "\n";
        
        return response($content, 200)
            ->header('Content-Type', 'text/plain');
    }
}
