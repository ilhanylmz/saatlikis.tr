<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AdminAIController extends Controller
{
    private function getCommonPrompt()
    {
        return "Sen 'Saatlikİş' (heyorbis.com) adlı platformun profesyonel içerik editörüsün. 
        Bu platform saatlik işler, part-time çalışma, ek gelir, kariyer tavsiyeleri ve öğrenci işleri üzerine odaklanmaktadır. 
        Hedef kitlen iş arayan gençler, öğrenciler ve esnek iş gücü arayan işverenlerdir. 
        Dili samimi ama profesyonel, motive edici ve bilgilendirici olmalıdır.";
    }

    public function generatePost(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'topic' => 'required|string|max:1000',
            'style' => 'nullable|string',
            'image_count' => 'nullable|integer|min:1|max:3'
        ]);

        $apiKey = config('services.openai.key');
        if (!$apiKey) {
            return response()->json(['error' => 'OPENAI_API_KEY bulunamadı.'], 500);
        }

        try {
            $response = Http::withToken($apiKey)
                ->withoutVerifying()
                ->timeout(60)
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    ['role' => 'system', 'content' => $this->getCommonPrompt() . " 
                    SEO & SLUG GÖREVİ:
                    - SEO Başlığı: Maksimum 60 karakter.
                    - SEO Açıklaması: Maksimum 155 karakter.
                    - Slug: Kısa, öz, kelime araları tireli (örn: ' Kariyer-tavsiyeleri').
                    
                    İÇERİK YAPISI:
                    - Stil: {$request->style}.
                    - HTML: Zengin içerik (H2, H3, strong, liste).
                    
                    GÖRSEL GÖREVİ (ÇOK ÖNEMLİ):
                    - {$request->image_count} adet KONUYLA DOĞRUDAN İLGİLİ İngilizce anahtar kelime üret.
                    - Kelimeler MUTLAKA iş, kariyer, çalışma, ofis ile alakalı olmalı.
                    - YANLIŞ örnekler: 'ocean', 'nature', 'beach', 'sunset'
                    - DOĞRU örnekler: 'office work', 'business meeting', 'job interview', 'working professional', 'career success', 'part time job'
                    - Her kelime grubu 2-3 kelime olmalı ve SPESIFIK olmalı.
                    
                    ÇIKTI: SADECE JSON.
                    {
                      'title': '...',
                      'slug': '...',
                      'excerpt': '...',
                      'content': '...',
                      'category': '...',
                      'tags': [],
                      'seo_title': '...',
                      'seo_description': '...',
                      'image_queries': ['office workspace', 'business professional']
                    }"],
                    ['role' => 'user', 'content' => "Konu: " . $request->topic]
                ],
                'response_format' => ['type' => 'json_object']
            ]);

            if ($response->failed()) {
                throw new \Exception("OpenAI API hatası: " . ($response->json()['error']['message'] ?? 'Bilinmeyen hata'));
            }

            $data = json_decode($response->json('choices.0.message.content'), true);
            
            // Fetch images - Pexels first, then reliable Picsum fallback
            $pexelsKey = config('services.pexels.key');
            $processedImages = [];
            $queries = $data['image_queries'] ?? ['business', 'professional'];
            
            // Log AI-generated queries for debugging
            Log::info("AI Generated Image Queries: " . json_encode($queries));
            
            foreach ($queries as $index => $q) {
                // SADECE PEXELS KULLANILIYOR
                $imageUrl = "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"; // Default fallback
                
                if ($pexelsKey) {
                    try {
                        // Random page for variety
                        $randomPage = rand(1, 5);
                        Log::info("Trying Pexels ONLY for query: {$q}, Page: {$randomPage}");
                        
                        $pexelsResponse = Http::withHeaders([
                            'Authorization' => $pexelsKey
                        ])
                        ->withoutVerifying() // FIX: Bypass SSL certificate issues
                        ->timeout(10)
                        ->get('https://api.pexels.com/v1/search', [
                            'query' => $q,
                            'per_page' => 1,
                            'page' => $randomPage,
                            'orientation' => 'landscape',
                            'size' => 'large',
                            'locale' => 'en-US'
                        ]);

                        Log::info("Pexels response status: " . $pexelsResponse->status());
                        
                        if ($pexelsResponse->successful() && !empty($pexelsResponse->json('photos'))) {
                            $photo = $pexelsResponse->json('photos')[0];
                            $imageUrl = $photo['src']['large2x'] ?? $photo['src']['large'] ?? $photo['src']['original'];
                            Log::info("✅ Pexels image found for: {$q} - URL: {$imageUrl}");
                        } else {
                            Log::warning("Pexels returned no photos for: {$q} - Checking response: " . substr($pexelsResponse->body(), 0, 200));
                        }
                    } catch (\Exception $e) {
                        Log::error("❌ Pexels failed for query: {$q} - " . $e->getMessage());
                    }
                } else {
                    Log::error("❌ Pexels API Key eksik!");
                }
                
                $processedImages[] = [
                    'url' => $imageUrl,
                    'query' => $q
                ];
            }

            $data['image'] = $processedImages[0]['url'];
            $data['processed_images'] = $processedImages;
            
            return response()->json($data);
        } catch (\Exception $e) {
            Log::error('AI Error: ' . $e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function refineField(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'field' => 'required|string',
            'value' => 'nullable|string',
            'instruction' => 'required|string'
        ]);

        $apiKey = config('services.openai.key');
        
        try {
            $response = Http::withToken($apiKey)
                ->withoutVerifying()
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    ['role' => 'system', 'content' => $this->getCommonPrompt() . " Sana bir blog yazısının '{$request->field}' alanı verilecek. Senden bu içeriği kullanıcının talimatına göre düzenlemen bekleniyor. SADECE düzenlenen metni döndür, açıklama yapma."],
                    ['role' => 'user', 'content' => "Mevcut değer: \"{$request->value}\"\nTalimat: {$request->instruction}"]
                ]
            ]);

            if ($response->failed()) {
                throw new \Exception($response->body());
            }

            return response()->json([
                'result' => trim($response->json('choices.0.message.content'), '"')
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'AI düzenleme yaparken bir hata oluştu.'], 500);
        }
    }

    public function generateImage(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'title' => 'nullable|string',
            'excerpt' => 'nullable|string',
            'category' => 'nullable|string'
        ]);

        $apiKey = config('services.openai.key');
        $pexelsKey = config('services.pexels.key');
        
        try {
            // Use AI to generate contextual image query based on content
            $response = Http::withToken($apiKey)
                ->withoutVerifying()
                ->timeout(30)
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    ['role' => 'system', 'content' => "Sen bir görsel editörüsün. Blog içeriğine uygun, İŞ ve KARİYER ile alakalı profesyonel bir görsel için İngilizce anahtar kelime üret. 

KURALLAR:
- SADECE 2-3 kelimelik İngilizce anahtar kelime döndür
- Kelimeler MUTLAKA iş, kariyer, ofis, çalışma hayatı ile alakalı olmalı
- HER SEFERİNDE MÜMKÜNSE FARKLI VARYASYONLAR ÜRET
- ASLA doğa, deniz, manzara, soyut kavramlar kullanma
- Örnek varyasyonlar: 'office team meeting', 'working on laptop', 'business handshake', 'modern office desk'

Başka hiçbir şey yazma, sadece anahtar kelime grubu döndür."],
                    ['role' => 'user', 'content' => "Başlık: {$request->title}\nÖzet: {$request->excerpt}\nKategori: {$request->category}\nRandomSeed: " . rand(1, 1000)]
                ]
            ]);

            if ($response->failed()) {
                throw new \Exception("OpenAI API hatası");
            }

            $imageQuery = trim($response->json('choices.0.message.content'));
            Log::info("AI Image Query: " . $imageQuery);
            
            // Try Pexels API
            if ($pexelsKey) {
                try {
                    // Fetch multiple photos and pick random
                    Log::info("Regenerate Image - Trying Pexels ONLY for: {$imageQuery}");
                    
                    $pexelsResponse = Http::withHeaders([
                        'Authorization' => $pexelsKey
                    ])
                    ->withoutVerifying() // FIX: Bypass SSL certificate issues
                    ->timeout(10)
                    ->get('https://api.pexels.com/v1/search', [
                        'query' => $imageQuery,
                        'per_page' => 15, // Get 15 photos
                        'page' => rand(1, 3), // Still randomize page slightly
                        'orientation' => 'landscape',
                        'size' => 'large', 
                        'locale' => 'en-US'
                    ]);

                    Log::info("Pexels regenerate response status: " . $pexelsResponse->status());

                    if ($pexelsResponse->successful() && !empty($pexelsResponse->json('photos'))) {
                        $photos = $pexelsResponse->json('photos');
                        // Pick a random photo from the results
                        $randomPhoto = $photos[array_rand($photos)];
                        
                        $finalUrl = $randomPhoto['src']['large2x'] ?? $randomPhoto['src']['large'] ?? $randomPhoto['src']['original'];
                        // Append random query param to prevent browser caching
                        $finalUrl .= (strpos($finalUrl, '?') !== false ? '&' : '?') . 'nocache=' . time() . rand(100,999);
                        
                        Log::info("✅ Returning Random Pexels Photo: " . $finalUrl);
                        
                        return response()->json([
                            'image' => $finalUrl,
                            'query' => $imageQuery,
                            'source' => 'pexels',
                            'photographer' => $randomPhoto['photographer']
                        ]);
                    } else {
                        Log::warning("Pexels regenerate returned no photos.");
                    }
                } catch (\Exception $e) {
                    Log::error('❌ Pexels regenerate failed: ' . $e->getMessage());
                }
            }
            
            Log::warning("⚠️ Returning DEFAULT Pexels image because API/Search failed.");
            // Eğer Pexels başarısız olursa, varsayılan bir ofis görseli döndür
            return response()->json([
                'image' => "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2&nocache=" . time(),
                'query' => 'default office',
                'source' => 'pexels-default'
            ]);
            
        } catch (\Exception $e) {
            Log::error('AI Image Generation Error: ' . $e->getMessage());
            
            // Ultimate fallback to generic business image
            return response()->json([
                'image' => "https://source.unsplash.com/1600x900/?business,professional&sig=" . time(),
                'query' => 'professional business',
                'source' => 'unsplash-fallback'
            ]);
        }
    }
    public function generateCampaign(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'topic' => 'required|string|max:1000'
        ]);

        $apiKey = config('services.openai.key');
        
        try {
            $response = Http::withToken($apiKey)
                ->withoutVerifying()
                ->timeout(60)
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o-mini',
                'messages' => [
                    ['role' => 'system', 'content' => $this->getCommonPrompt() . "
                    BİR E-POSTA KAMPANYASI OLUŞTURUYORSUN.
                    
                    GÖREVİN:
                    - Etkileyici bir e-posta konusu üret.
                    - Samimi ama profesyonel, harekete geçirici bir içerik metni üret.
                    - Uygun bir buton metni üret (örn: 'Hemen Katıl', 'İndirimi Yakala').
                    - Uygun bir İngilizce görsel arama kelimesi üret (iş/kariyer odaklı).
                    
                    ÇIKTI: SADECE JSON.
                    {
                      'title': '...', (Dahili kampanya adı)
                      'subject': '...', (E-posta konusu)
                      'content': '...', (Email gövdesi - düz metin, satır atlamalı)
                      'button_text': '...',
                      'image_query': '...'
                    }"],
                    ['role' => 'user', 'content' => "Kampanya Konusu: " . $request->topic]
                ],
                'response_format' => ['type' => 'json_object']
            ]);

            if ($response->failed()) {
                throw new \Exception("OpenAI API hatası");
            }

            $data = json_decode($response->json('choices.0.message.content'), true);
            
            // Image Fetch
            $pexelsKey = config('services.pexels.key');
            $imageUrl = "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
            
            if ($pexelsKey && !empty($data['image_query'])) {
                 try {
                    $pexelsResponse = Http::withHeaders(['Authorization' => $pexelsKey])
                    ->withoutVerifying()
                    ->get('https://api.pexels.com/v1/search', [
                        'query' => $data['image_query'],
                        'per_page' => 1,
                        'orientation' => 'landscape'
                    ]);
                    
                    if ($pexelsResponse->successful() && !empty($pexelsResponse->json('photos'))) {
                        $imageUrl = $pexelsResponse->json('photos')[0]['src']['large2x'];
                    }
                } catch (\Exception $e) {}
            }

            $data['banner_image'] = $imageUrl;
            return response()->json($data);

        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
