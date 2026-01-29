<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Http;

class AdminAnalysisController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Analysis/Competitor');
    }

    public function analyze(Request $request)
    {
        $request->validate([
            'url' => 'required|url'
        ]);

        $url = $request->input('url');
        
        // 1. Basic Scraping (Meta tags)
        try {
            $response = Http::timeout(10)->get($url);
            $html = $response->body();
            
            // Extract title
            preg_match('/<title>(.*?)<\/title>/s', $html, $matches);
            $title = $matches[1] ?? 'Bulunamadı';

            // Extract description
            preg_match('/<meta name="description" content="(.*?)"/s', $html, $matches);
            $description = $matches[1] ?? 'Bulunamadı';
            
        } catch (\Exception $e) {
            return back()->with('error', 'Siteye erişilemedi: ' . $e->getMessage());
        }

        // 2. Mock AI Analysis (Since we don't have API Key guaranteed yet)
        // In production, this would send $html to OpenAI
        
        $aiAnalysis = [
            'score' => rand(60, 90),
            'swot' => [
                'strengths' => ['Güçlü alan adı otoritesi', 'Hızlı açılış süresi'],
                'weaknesses' => ['Mobil uyumluluk sorunları', 'Yetersiz içerik'],
                'opportunities' => ['Blog trafiği artırılabilir', 'Video içerik eklenebilir'],
                'threats' => ['Yeni rakipler', 'Değişen SEO algoritmaları']
            ],
            'seo_suggestions' => [
                'Meta açıklamaları çok kısa.',
                'H1 etiketi birden fazla kullanılmış.',
                'Görsel alt etiketleri eksik.'
            ]
        ];

        return back()->with('analysis', [
            'url' => $url,
            'meta' => compact('title', 'description'),
            'ai' => $aiAnalysis
        ]);
    }
}
