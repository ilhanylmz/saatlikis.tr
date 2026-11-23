<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\JobListing;
use App\Models\User;
use App\Models\BlogPost;

class DashboardAIController extends Controller
{
    public function getSummary()
    {
        if (!session('is_admin')) {
            return response()->json(['summary' => 'Yetkisiz erişim.'], 403);
        }

        $apiKey = config('services.openai.key');
        if (!$apiKey) {
            return response()->json(['summary' => 'OpenAI API anahtarı ayarlanmamış (OPENAI_API_KEY).']);
        }

        $stats = [
            'total_jobs' => JobListing::count() ?? 0,
            'total_users' => User::count() ?? 0,
            'total_posts' => BlogPost::count() ?? 0,
            'latest_jobs' => JobListing::latest()->take(3)->pluck('title')->toArray() ?? [],
        ];

        try {
            $prompt = "Sen SaatlikIs.tr platformunun yapay zeka asistanısın. 
            İşte güncel istatistikler:
            - Toplam Kullanıcı: {$stats['total_users']}
            - Aktif İlanlar: {$stats['total_jobs']}
            - Blog Yazıları: {$stats['total_posts']}
            - Son Eklenen İlanlar: " . (empty($stats['latest_jobs']) ? 'Henüz ilan yok' : implode(', ', $stats['latest_jobs'])) . "
            
            Bu verilere dayanarak yöneticiye kısa, motive edici ve stratejik bir özet ver (Maksimum 3-4 cümle). 
            Türkiye saati ile şu an: " . now()->format('H:i') . ".";

            $response = Http::timeout(15)->withToken($apiKey)->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    ['role' => 'system', 'content' => 'Sen profesyonel ve yardımcı bir platform asistanısın.'],
                    ['role' => 'user', 'content' => $prompt]
                ],
                'max_tokens' => 150
            ]);

            if ($response->failed()) {
                return response()->json(['summary' => 'API Hatası: ' . $response->status() . ' - Lütfen API anahtarını kontrol edin.']);
            }

            $summary = $response->json('choices.0.message.content');
            return response()->json(['summary' => $summary]);

        } catch (\Exception $e) {
            return response()->json(['summary' => 'Sistem Hatası: ' . $e->getMessage()]);
        }
    }
}
