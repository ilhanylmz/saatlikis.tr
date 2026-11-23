<?php

namespace App\Http\Controllers;

use App\Models\WhatsAppContact;
use App\Models\WhatsAppLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class WhatsAppWebhookController extends Controller
{
    /**
     * Webhook bilgi sayfası (GET isteği için)
     */
    public function info()
    {
        return response()->json([
            'status' => 'active',
            'message' => 'WhatsApp Webhook is ready',
            'endpoint' => url('/webhook/whatsapp/maytapi'),
            'method' => 'POST',
            'csrf_exempt' => true,
            'supported_events' => [
                'message' => 'Gelen mesajlar (DURDUR, BAŞLA)',
                'status' => 'Durum güncellemeleri (delivered, read, failed)',
                'ack' => 'Teslim onayları (0=pending, 1=sent, 2=delivered, 3=read, -1=failed)',
            ],
            'recent_logs' => $this->getRecentWebhookLogs(),
            'instructions' => [
                '1. Maytapi Console\'a gidin: https://console.maytapi.com/',
                '2. Product > Settings > Webhooks',
                '3. Bu URL\'i ekleyin: ' . url('/webhook/whatsapp/maytapi'),
                '4. Event\'leri aktifleştirin: Message Status, Message Ack, Incoming Messages',
                '5. Test mesajı gönderin ve bu sayfayı yenileyin',
            ],
        ], 200, [], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    }

    /**
     * Son webhook loglarını al
     */
    protected function getRecentWebhookLogs()
    {
        try {
            $logFile = storage_path('logs/laravel.log');
            if (!file_exists($logFile)) {
                return ['message' => 'Log dosyası bulunamadı'];
            }

            $lines = file($logFile);
            $webhooks = [];
            
            // Son 500 satırı kontrol et
            $lines = array_slice($lines, -500);
            
            foreach ($lines as $line) {
                if (strpos($line, 'WhatsApp Webhook') !== false) {
                    $webhooks[] = trim($line);
                }
            }

            if (empty($webhooks)) {
                return ['message' => 'Henüz webhook çağrısı alınmadı'];
            }

            return array_slice(array_reverse($webhooks), 0, 10);
        } catch (\Exception $e) {
            return ['error' => $e->getMessage()];
        }
    }

    /**
     * Maytapi webhook handler
     * Gelen mesajları ve durum güncellemelerini işler
     */
    public function handleMaytapi(Request $request)
    {
        try {
            $data = $request->all();
            Log::info('WhatsApp Webhook Received:', $data);

            $type = $data['type'] ?? null;

            // Mesaj geldiğinde
            if ($type === 'message') {
                $this->handleIncomingMessage($data);
            }

            // Durum güncellemesi geldiğinde (type: status veya ack)
            if ($type === 'status' || $type === 'ack' || isset($data['ack'])) {
                $this->handleStatusUpdate($data);
            }

            // Eğer type belirtilmemişse ama message_id ve status varsa durum güncellemesi olarak işle
            if (!$type && (isset($data['id']) || isset($data['message_id'])) && (isset($data['status']) || isset($data['ack']))) {
                $this->handleStatusUpdate($data);
            }

            return response()->json(['success' => true]);

        } catch (\Exception $e) {
            Log::error('WhatsApp Webhook Error: ' . $e->getMessage());
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Gelen mesajları işle (DURDUR, STOP, vb.)
     */
    protected function handleIncomingMessage($data)
    {
        // Maytapi'nin farklı formatlarını destekle
        $message = $data['message'] ?? [];
        $from = $data['user']['phone'] ?? $data['user']['id'] ?? $message['from'] ?? null;
        $text = strtoupper(trim($message['text'] ?? ''));

        if (!$from) {
            Log::warning('WhatsApp Webhook: Telefon numarası bulunamadı', $data);
            return;
        }

        // Telefon numarasını formatla (905367231178 -> +905367231178)
        $phone = $this->formatPhone($from);

        Log::info("Gelen mesaj işleniyor: $phone - $text");

        // DURDUR, STOP, VAZGEÇ gibi kelimeler
        $optOutKeywords = ['DURDUR', 'STOP', 'VAZGEC', 'VAZGEÇ', 'IPTAL', 'İPTAL', 'UNSUBSCRIBE'];

        if (in_array($text, $optOutKeywords)) {
            $this->handleOptOut($phone);
            Log::info("Opt-out işlendi: $phone");
        }

        // BAŞLA, START, DEVAM gibi kelimeler (tekrar abone ol)
        $optInKeywords = ['BASLA', 'BAŞLA', 'START', 'DEVAM', 'SUBSCRIBE'];

        if (in_array($text, $optInKeywords)) {
            $this->handleOptIn($phone);
            Log::info("Opt-in işlendi: $phone");
        }
    }

    /**
     * Opt-out işlemi (Mesaj almayı durdur)
     */
    protected function handleOptOut($phone)
    {
        $contact = WhatsAppContact::where('phone', $phone)->first();

        if ($contact) {
            $contact->update([
                'is_opted_out' => true,
                'opted_out_at' => now(),
            ]);
            Log::info("Opt-out: $phone");
        } else {
            // Kişi yoksa oluştur ve opt-out yap
            WhatsAppContact::create([
                'phone' => $phone,
                'is_opted_out' => true,
                'opted_out_at' => now(),
                'notes' => 'Otomatik opt-out (DURDUR mesajı)',
            ]);
            Log::info("Yeni kişi oluşturuldu ve opt-out: $phone");
        }

        // Onay mesajı gönder (opsiyonel)
        // $this->sendOptOutConfirmation($phone);
    }

    /**
     * Opt-in işlemi (Tekrar mesaj almaya başla)
     */
    protected function handleOptIn($phone)
    {
        $contact = WhatsAppContact::where('phone', $phone)->first();

        if ($contact) {
            $contact->update([
                'is_opted_out' => false,
                'opted_out_at' => null,
            ]);
            Log::info("Opt-in: $phone");
        }

        // Hoşgeldin mesajı gönder (opsiyonel)
        // $this->sendOptInConfirmation($phone);
    }

    /**
     * Durum güncellemelerini işle (delivered, read, failed)
     */
    protected function handleStatusUpdate($data)
    {
        // Maytapi webhook'ta data array içinde gelebilir
        $items = $data['data'] ?? [$data];
        
        // Array ise her bir item'ı işle
        if (!is_array($items) || empty($items)) {
            Log::warning('WhatsApp Webhook: data array boş', $data);
            return;
        }
        
        foreach ($items as $item) {
            $this->processStatusItem($item, $data);
        }
    }
    
    /**
     * Tek bir status item'ı işle
     */
    protected function processStatusItem($item, $originalData)
    {
        // Maytapi farklı formatlar kullanabilir
        $messageId = $item['msgId'] ??                 // Maytapi format
                    $item['id'] ??
                    $item['message_id'] ??
                    $item['messageId'] ??
                    $originalData['id'] ??
                    null;
        
        // Status - ackType veya ackCode'dan al
        $ackType = $item['ackType'] ?? null;
        $ackCode = $item['ackCode'] ?? null;
        $status = $item['status'] ?? $originalData['status'] ?? null;
        
        // ackType'dan status belirle
        if ($ackType) {
            $statusMap = [
                'pending' => 'pending',
                'sent' => 'sent',
                'delivered' => 'delivered',
                'reached' => 'delivered',  // reached = delivered
                'read' => 'read',
                'played' => 'read',
                'failed' => 'failed',
            ];
            $status = $statusMap[$ackType] ?? $ackType;
        }
        
        // ackCode'dan status belirle
        if ($ackCode !== null && !$status) {
            $codeMap = [
                0 => 'pending',
                1 => 'sent',
                2 => 'delivered',
                3 => 'read',
                -1 => 'failed',
            ];
            $status = $codeMap[$ackCode] ?? null;
        }

        if (!$messageId) {
            Log::warning('WhatsApp Webhook: message_id bulunamadı', $originalData);
            return;
        }

        if (!$status) {
            Log::warning('WhatsApp Webhook: status bulunamadı', $originalData);
            return;
        }

        $log = WhatsAppLog::where('message_id', $messageId)->first();
        if (!$log) {
            Log::warning("WhatsApp Webhook: Log bulunamadı - message_id: $messageId");
            return;
        }

        // Durumu güncelle
        $oldStatus = $log->status;
        $log->status = $status;

        if ($status === 'delivered' && !$log->delivered_at) {
            $log->delivered_at = now();
            if ($log->campaign_id && $oldStatus !== 'delivered') {
                $log->campaign->increment('delivered_count');
            }
        } elseif ($status === 'read' && !$log->read_at) {
            $log->read_at = now();
            if ($log->campaign_id && $oldStatus !== 'read') {
                $log->campaign->increment('read_count');
            }
        } elseif ($status === 'failed' && $oldStatus !== 'failed') {
            $log->error_message = $item['error'] ?? $originalData['error'] ?? 'Unknown error';
            if ($log->campaign_id) {
                $log->campaign->increment('failed_count');
            }
        }

        $log->save();

        Log::info("WhatsApp Durum güncellendi: $messageId - $oldStatus -> $status");
    }

    /**
     * Telefon numarasını formatla
     */
    protected function formatPhone($phone)
    {
        // Sadece rakamları al
        $phone = preg_replace('/[^0-9]/', '', $phone);

        // +90 ile başlamıyorsa ekle
        if (!str_starts_with($phone, '90')) {
            if (str_starts_with($phone, '0')) {
                $phone = '90' . substr($phone, 1);
            } else {
                $phone = '90' . $phone;
            }
        }

        return '+' . $phone;
    }

    /**
     * Opt-out onay mesajı gönder (opsiyonel)
     */
    protected function sendOptOutConfirmation($phone)
    {
        // WhatsAppService kullanarak onay mesajı gönder
        // $service = app(\App\Services\WhatsAppService::class);
        // $service->sendMessage($phone, "Mesajlarımızdan çıkarıldınız. Tekrar almak için BAŞLA yazın.");
    }

    /**
     * Opt-in hoşgeldin mesajı gönder (opsiyonel)
     */
    protected function sendOptInConfirmation($phone)
    {
        // WhatsAppService kullanarak hoşgeldin mesajı gönder
        // $service = app(\App\Services\WhatsAppService::class);
        // $service->sendMessage($phone, "Tekrar hoş geldiniz! Mesajlarımızı almaya devam edeceksiniz.");
    }
}
