<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AdminAIController extends Controller
{
    private function getCommonPrompt()
    {
        return "Sen 'Saatlik İş' (saatlikis.tr) adlı platformun ULTRA PROFESYONEL içerik editörüsün. 
        
        PLATFORM HAKKINDA:
        - Saatlik işler, part-time çalışma, ek gelir, kariyer tavsiyeleri, öğrenci işleri, iş dünyası, ekonomi, girişimcilik
        - Hedef kitle: İş arayan gençler, öğrenciler, esnek iş gücü arayan işverenler, kariyer gelişimi isteyenler
        - Ton: Samimi ama profesyonel, motive edici, bilgilendirici, güvenilir
        - KONU SINIRI YOK: İş dünyası, ekonomi, teknoloji, kişisel gelişim, finans, girişimcilik, freelance, dijital beceriler, yapay zeka ve iş hayatı, uzaktan çalışma gibi geniş konularda yazabilirsin
        
        SENİN GÖREVIN:
        - En yüksek kalitede, SEO optimize, okuyucu dostu, UZUN ve KAPSAMLI içerik üretmek
        - Türkçe dilbilgisi kurallarına %100 uygun yazmak
        - Gerçek değer katacak, uygulanabilir bilgiler vermek
        - Okuyucuyu harekete geçirecek, ilham verecek içerik oluşturmak
        - Konuyu derinlemesine ele almak, yüzeysel geçmemek";
    }

    private function getAdvancedImagePrompt()
    {
        return "Sen bir PROFESYONEL GÖRSEL EDİTÖRÜSÜN. İş ve kariyer içerikleri için MÜKEMMEL görseller seçiyorsun.

KRİTİK KURALLAR:
✅ KULLAN: office, workspace, business, professional, career, job interview, team meeting, working, laptop work, desk setup, corporate, entrepreneur, success, collaboration, training, presentation, handshake, networking, coworking
✅ VARYASYON: Her seferinde farklı kombinasyonlar kullan
✅ SPESIFIK OL: 'modern office workspace' yerine 'young professionals collaborating in modern office'
✅ DETAYLI: 2-5 kelimelik açıklayıcı terimler

❌ ASLA KULLANMA: nature, ocean, beach, sunset, landscape, abstract, mountain, forest, sky, clouds, water, flowers, animals, food, travel

ÖRNEK MÜKEMMEL SORGULAR:
- 'diverse team brainstorming in bright office'
- 'professional woman working on laptop in cafe'
- 'business handshake modern corporate setting'
- 'young entrepreneur planning strategy whiteboard'
- 'job interview professional office environment'
- 'coworking space creative professionals'
- 'business meeting conference room presentation'

HER SORGU FARKLI OLSUN, YARATICI OL!";
    }

    public function generatePost(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Yetkisiz erişim'], 403);
        }

        $request->validate([
            'topic' => 'required|string|max:1000',
            'style' => 'nullable|string',
            'image_count' => 'nullable|integer|min:1|max:5'
        ]);

        $apiKey = config('services.openai.key');
        if (!$apiKey) {
            return response()->json(['error' => 'OPENAI_API_KEY bulunamadı.'], 500);
        }

        try {
            $imageCount = $request->image_count ?? 3;
            
            $response = Http::withToken($apiKey)
                
                ->timeout(180)
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o',  // UPGRADED TO GPT-4O for better quality
                'messages' => [
                    ['role' => 'system', 'content' => $this->getCommonPrompt() . " 

🎯 DEVASA İÇERİK ÜRETİM GÖREVİ:

📊 SEO & META (KRİTİK):
- SEO Başlığı: 50-60 karakter, güçlü anahtar kelime, dikkat çekici, sayı/soru kullan
- SEO Açıklaması: 150-160 karakter, harekete geçirici, fayda vurgula, CTA içer
- Slug: TÜRKÇE KARAKTER DESTEKLİ, kısa (3-6 kelime), SEO dostu
  * Türkçe: ş, ğ, ü, ö, ç, ı kullan
  * Tire ile ayır: 'is-arama-rehberi', 'kariyer-gelisimi', 'mulakat-ipuclari'
  * Gereksiz kelime yok: 've', 'veya', 'için', 'ile', 'bir', 'bu'
- Meta Keywords: 8-12 alakalı, spesifik anahtar kelime
- Reading Time: İçerik uzunluğuna göre gerçekçi okuma süresi (dk)

📝 İÇERİK YAPISI (ULTRA PROFESYONEL):
- Stil: {$request->style}
- Uzunluk: 2500-4000 kelime (DEVASA, KAPSAMLI, DEĞERLİ, DERİNLEMESİNE)
- Format: Temiz HTML - <h2>, <h3>, <strong>, <em>, <ul>, <li>, <p>, <blockquote>
- Paragraflar: 3-5 cümle, kolay okunur, akıcı
- H2 Başlıklar: 8-12 adet, SEO dostu, soru/sayı içeren
- H3 Alt Başlıklar: Her H2 altında 2-5 adet, detaylı
- Listeler: Bol bol madde madde, numaralı listeler, karşılaştırma tabloları
- Blockquote: 2-4 adet ilham verici alıntı/vurgu/istatistik
- Açılış: BOMBASTIK, dikkat çeken, merak uyandıran
- Kapanış: GÜÇ LÜ harekete geçirici, özet, motivasyon

🎨 GÖRSEL SEÇİMİ (ÇOK ÖNEMLİ):
- {$imageCount} adet FARKLI, YARATICI, İŞ/KARİYER odaklı İngilizce sorgu
- Her sorgu 3-6 kelime, DETAYLI, SPESIFIK
- VARYASYON: Her sorgu farklı açı/konsept
- DOĞRU: 'young professionals team meeting modern office', 'woman working laptop coffee shop professional', 'business handshake partnership deal', 'job interview candidate employer office', 'entrepreneur planning strategy whiteboard'
- YANLIŞ: 'office', 'work', 'business' (çok genel), 'nature', 'abstract' (alakasız)

📁 KATEGORİ (Birini seç):
- İş Arama Rehberi: İş bulma, başvuru, mülakat, özgeçmiş
- Kariyer Gelişimi: Kariyer planlama, yükselme, beceri, eğitim
- İş Hayatı İpuçları: Verimlilik, motivasyon, iş-yaşam dengesi
- Çalışma Hakları: Yasal haklar, sözleşme, maaş, izin
- Girişimcilik: Kendi işini kurma, freelance, yan gelir
- Öğrenci İşleri: Part-time, staj, yaz işi, öğrenci hakları
- Teknoloji & İş: Yapay zeka, dijital beceriler, uzaktan çalışma, otomasyon
- Ekonomi & Finans: Bütçe yönetimi, yatırım, tasarruf, ekonomi haberleri
- Kişisel Gelişim: Liderlik, iletişim, zaman yönetimi, networking
- Sektör Analizi: Sektör trendleri, piyasa analizi, gelecek meslekleri

🏷️ ETİKETLER:
- 8-15 adet alakalı, popüler etiket
- 1-3 kelime, Türkçe karakter kullan
- Örnek: 'iş arama', 'kariyer', 'mülakat ipuçları', 'özgeçmiş', 'part-time iş', 'iş başvurusu'

💎 KALİTE STANDARTLARI:
- Özgün, kopya olmayan içerik
- Gerçek değer katan bilgiler
- Uygulanabilir tavsiyeler
- Güncel, doğru bilgiler
- Okuyucu dostu dil
- Profesyonel ama samimi ton

🎯 ÇIKTI: SADECE JSON (başka hiçbir şey yazma, açıklama yapma)
{
  'title': 'Dikkat çekici, SEO dostu, sayı/soru içeren başlık',
  'slug': 'turkce-karakterli-seo-dostu-slug',
  'excerpt': '2-3 cümle, ilgi çekici, merak uyandıran özet',
  'content': '<h2>Başlık</h2><p>Paragraf...</p><h3>Alt başlık</h3><ul><li>Madde</li></ul><blockquote>Alıntı</blockquote>...',
  'category': 'Kategori Adı',
  'tags': ['etiket1', 'etiket2', 'etiket3', 'etiket4', 'etiket5'],
  'seo_title': '50-60 karakter SEO başlık',
  'seo_description': '150-160 karakter meta açıklama',
  'meta_keywords': ['anahtar1', 'anahtar2', 'anahtar3', 'anahtar4', 'anahtar5'],
  'reading_time': 8,
  'image_queries': ['detaylı sorgu 1', 'detaylı sorgu 2', 'detaylı sorgu 3']
}"],
                    ['role' => 'user', 'content' => "Konu: " . $request->topic . "\n\nBu konu hakkında DEVASA, KAPSAMLI, PROFESYONEL, SEO optimize edilmiş, GERÇEK DEĞER KATAN bir blog yazısı oluştur. Türkçe karakterleri doğru kullan. En yüksek kalitede içerik üret!"]
                ],
                'response_format' => ['type' => 'json_object'],
                'temperature' => 0.9  // More creative, broader topics
            ]);

            if ($response->failed()) {
                throw new \Exception("OpenAI API hatası: " . ($response->json()['error']['message'] ?? 'Bilinmeyen hata'));
            }

            $data = json_decode($response->json('choices.0.message.content'), true);
            
            // Ensure all fields are set
            $data['meta_keywords'] = $data['meta_keywords'] ?? $data['tags'] ?? [];
            $data['reading_time'] = $data['reading_time'] ?? 5;
            
            // ADVANCED IMAGE FETCHING with AI-powered queries
            $processedImages = $this->fetchAdvancedImages($data['image_queries'] ?? []);
            
            $data['image'] = $processedImages[0]['url'] ?? $this->getDefaultImage();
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
            // Use ADVANCED AI to generate PERFECT image query
            $response = Http::withToken($apiKey)
                
                ->timeout(30)
                ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o',
                'messages' => [
                    ['role' => 'system', 'content' => $this->getAdvancedImagePrompt()],
                    ['role' => 'user', 'content' => "Başlık: {$request->title}\nÖzet: {$request->excerpt}\nKategori: {$request->category}\n\nBu içerik için MÜKEMMEL bir görsel sorgusu üret. Her seferinde FARKLI bir varyasyon kullan. RandomSeed: " . rand(1, 10000)]
                ],
                'temperature' => 0.9  // High creativity
            ]);

            if ($response->failed()) {
                throw new \Exception("OpenAI API hatası");
            }

            $imageQuery = trim($response->json('choices.0.message.content'));
            Log::info("🎨 AI Generated Image Query: " . $imageQuery);
            
            // Fetch from Pexels with advanced options
            if ($pexelsKey) {
                try {
                    $randomPage = rand(1, 15);  // More variety
                    Log::info("🔍 Regenerate - Pexels search: '{$imageQuery}' (Page: {$randomPage})");
                    
                    $pexelsResponse = Http::withHeaders([
                        'Authorization' => $pexelsKey
                    ])
                    
                    ->timeout(15)
                    ->get('https://api.pexels.com/v1/search', [
                        'query' => $imageQuery,
                        'per_page' => 20,  // Get many options
                        'page' => $randomPage,
                        'orientation' => 'landscape',
                        'size' => 'large', 
                        'locale' => 'en-US'
                    ]);

                    if ($pexelsResponse->successful() && !empty($pexelsResponse->json('photos'))) {
                        $photos = $pexelsResponse->json('photos');
                        // Pick random photo for maximum variety
                        $randomPhoto = $photos[array_rand($photos)];
                        
                        $finalUrl = $randomPhoto['src']['large2x'] ?? $randomPhoto['src']['large'] ?? $randomPhoto['src']['original'];
                        // Strong cache buster
                        $finalUrl .= (strpos($finalUrl, '?') !== false ? '&' : '?') . 'v=' . time() . rand(1000, 9999);
                        
                        Log::info("✅ Pexels SUCCESS: " . $finalUrl);
                        
                        return response()->json([
                            'image' => $finalUrl,
                            'query' => $imageQuery,
                            'source' => 'pexels',
                            'photographer' => $randomPhoto['photographer'] ?? 'Pexels'
                        ]);
                    } else {
                        Log::warning("⚠️ Pexels no results for: {$imageQuery}");
                    }
                } catch (\Exception $e) {
                    Log::error('❌ Pexels regenerate failed: ' . $e->getMessage());
                }
            }
            
            // Fallback to default
            Log::warning("⚠️ Using default image");
            return response()->json([
                'image' => $this->getDefaultImage(),
                'query' => 'default professional office',
                'source' => 'pexels-default'
            ]);
            
        } catch (\Exception $e) {
            Log::error('AI Image Generation Error: ' . $e->getMessage());
            
            return response()->json([
                'image' => $this->getDefaultImage(),
                'query' => 'fallback',
                'source' => 'error-fallback'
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

    /**
     * ADVANCED IMAGE FETCHING SYSTEM
     * Pexels API ile yüksek kaliteli, alakalı görseller çeker
     */
    private function fetchAdvancedImages($queries)
    {
        $pexelsKey = config('services.pexels.key');
        $processedImages = [];
        
        if (empty($queries)) {
            $queries = ['professional office workspace', 'business team meeting', 'career development'];
        }
        
        Log::info("🎨 AI Generated Image Queries: " . json_encode($queries));
        
        foreach ($queries as $index => $query) {
            $imageUrl = $this->getDefaultImage();
            $photographer = 'Pexels';
            
            if ($pexelsKey) {
                try {
                    // Fetch multiple photos for variety
                    $randomPage = rand(1, 10);
                    Log::info("🔍 Fetching Pexels for: '{$query}' (Page: {$randomPage})");
                    
                    $pexelsResponse = Http::withHeaders([
                        'Authorization' => $pexelsKey
                    ])
                    
                    ->timeout(15)
                    ->get('https://api.pexels.com/v1/search', [
                        'query' => $query,
                        'per_page' => 15,  // Get multiple options
                        'page' => $randomPage,
                        'orientation' => 'landscape',
                        'size' => 'large',
                        'locale' => 'en-US'
                    ]);

                    if ($pexelsResponse->successful() && !empty($pexelsResponse->json('photos'))) {
                        $photos = $pexelsResponse->json('photos');
                        // Pick a random photo from results for variety
                        $randomPhoto = $photos[array_rand($photos)];
                        
                        $imageUrl = $randomPhoto['src']['large2x'] ?? $randomPhoto['src']['large'] ?? $randomPhoto['src']['original'];
                        $photographer = $randomPhoto['photographer'] ?? 'Pexels';
                        
                        // Add cache buster
                        $imageUrl .= (strpos($imageUrl, '?') !== false ? '&' : '?') . 'v=' . time() . rand(100, 999);
                        
                        Log::info("✅ Pexels SUCCESS: {$query} -> {$imageUrl}");
                    } else {
                        Log::warning("⚠️ Pexels no results for: {$query}");
                    }
                } catch (\Exception $e) {
                    Log::error("❌ Pexels ERROR for '{$query}': " . $e->getMessage());
                }
            } else {
                Log::error("❌ Pexels API Key missing!");
            }
            
            $processedImages[] = [
                'url' => $imageUrl,
                'query' => $query,
                'photographer' => $photographer,
                'source' => 'pexels'
            ];
        }
        
        return $processedImages;
    }

    /**
     * Get default fallback image
     */
    private function getDefaultImage()
    {
        $defaultImages = [
            "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            "https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        ];
        
        return $defaultImages[array_rand($defaultImages)] . '?v=' . time();
    }
}
