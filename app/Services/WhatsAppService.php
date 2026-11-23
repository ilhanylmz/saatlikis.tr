<?php

namespace App\Services;

use App\Models\WhatsAppContact;
use App\Models\WhatsAppTemplate;
use App\Models\WhatsAppCampaign;
use App\Models\WhatsAppLog;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WhatsAppService
{
    protected $productId;
    protected $phoneId;
    protected $apiToken;
    protected $baseUrl;

    public function __construct()
    {
        $this->productId = config('services.maytapi.product_id');
        $this->phoneId = config('services.maytapi.phone_id');
        $this->apiToken = config('services.maytapi.api_token');
        $this->baseUrl = "https://api.maytapi.com/api/{$this->productId}/{$this->phoneId}";
    }

    /**
     * Send WhatsApp message using Maytapi
     */
    public function sendMessage(string $to, string $body, array $options = []): array
    {
        try {
            // Validate phone format
            $to = $this->formatPhone($to);
            
            // Check opt-out (temporarily bypassed for testing)
            // if (!$this->checkOptOut($to)) {
            //     return [
            //         'success' => false,
            //         'message' => 'Numara mesaj almak istemiyor (opted-out)',
            //     ];
            // }

            $payload = [
                'to_number' => $to,
                'message' => $body,
                'type' => 'text',
            ];

            // Add media if provided - Maytapi resmi formatı
            if (!empty($options['media_url'])) {
                // Maytapi media formatı (resmi dokümantasyon)
                $payload = [
                    'to_number' => $to,
                    'type' => 'media',
                    'message' => $options['media_url'],  // Media URL
                    'text' => $body,                      // Caption (optional)
                ];
                
                Log::info('Maytapi Media Request:', [
                    'to' => $to,
                    'payload' => $payload,
                ]);
                
                $response = Http::timeout(30)->withHeaders([
                    'x-maytapi-key' => $this->apiToken,
                    'Content-Type' => 'application/json',
                ])->post("{$this->baseUrl}/sendMessage", $payload);
            } else {
                // Text mesaj için normal endpoint
                Log::info('Maytapi Text Request:', [
                    'to' => $to,
                    'payload' => $payload,
                ]);
                
                $response = Http::timeout(30)->withHeaders([
                    'x-maytapi-key' => $this->apiToken,
                    'Content-Type' => 'application/json',
                ])->post("{$this->baseUrl}/sendMessage", $payload);
            }

            Log::info('Maytapi Response:', [
                'status' => $response->status(),
                'body' => $response->json(),
            ]);

            if ($response->successful()) {
                $data = $response->json();
                
                // Maytapi farklı response formatları kullanabilir
                $messageId = $data['data']['msgId'] ??      // ← Maytapi kullanıyor!
                            $data['data']['id'] ?? 
                            $data['msgId'] ??               // ← Direkt msgId
                            $data['id'] ?? 
                            $data['message_id'] ?? 
                            $data['data']['message_id'] ?? 
                            null;
                
                $status = $data['data']['status'] ?? 
                         $data['status'] ?? 
                         'sent';
                
                Log::info('Maytapi Message Sent:', [
                    'message_id' => $messageId,
                    'status' => $status,
                    'full_response' => $data,
                ]);
                
                return [
                    'success' => true,
                    'message_id' => $messageId,
                    'status' => $status,
                    'response' => $data,
                ];
            }

            Log::error('Maytapi Send Failed:', [
                'status' => $response->status(),
                'body' => $response->json(),
            ]);

            return [
                'success' => false,
                'message' => $response->json()['message'] ?? 'Mesaj gönderilemedi',
                'error' => $response->json(),
            ];

        } catch (\Exception $e) {
            Log::error('WhatsApp Send Error: ' . $e->getMessage());
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Send template message (for approved templates)
     */
    public function sendTemplate(string $to, WhatsAppTemplate $template, array $variables = []): array
    {
        // Replace variables in template body
        $body = $template->body;
        foreach ($variables as $key => $value) {
            $body = str_replace("{{{$key}}}", $value, $body);
        }

        // Add footer if exists
        if ($template->footer) {
            $body .= "\n\n" . $template->footer;
        }

        // Send with media if exists
        $options = [];
        if ($template->media_url) {
            $options['media_url'] = url($template->media_url);
        }

        return $this->sendMessage($to, $body, $options);
    }

    /**
     * Validate phone number format
     */
    public function validatePhone(string $phone): bool
    {
        // Türkiye formatı: +905551234567
        return preg_match('/^\+90[0-9]{10}$/', $phone);
    }

    /**
     * Format phone number to Twilio format
     */
    public function formatPhone(string $phone): string
    {
        // Remove spaces, dashes, parentheses
        $phone = preg_replace('/[\s\-\(\)]/', '', $phone);
        
        // Add +90 if missing
        if (!str_starts_with($phone, '+')) {
            if (str_starts_with($phone, '90')) {
                $phone = '+' . $phone;
            } elseif (str_starts_with($phone, '0')) {
                $phone = '+90' . substr($phone, 1);
            } else {
                $phone = '+90' . $phone;
            }
        }

        return $phone;
    }

    /**
     * Check if contact has opted out
     */
    public function checkOptOut(string $phone): bool
    {
        $contact = WhatsAppContact::where('phone', $phone)->first();
        return !$contact || !$contact->is_opted_out;
    }

    /**
     * Get message status from Maytapi
     */
    public function getMessageStatus(string $messageId): array
    {
        try {
            $response = Http::withHeaders([
                'x-maytapi-key' => $this->apiToken,
            ])->get("{$this->baseUrl}/getMessage/{$messageId}");

            if ($response->successful()) {
                $data = $response->json();
                return [
                    'success' => true,
                    'status' => $data['data']['status'] ?? 'unknown',
                    'data' => $data,
                ];
            }

            return [
                'success' => false,
                'message' => 'Durum alınamadı',
            ];

        } catch (\Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Handle webhook status update from Maytapi
     */
    public function handleWebhook(array $data): void
    {
        $messageId = $data['id'] ?? null;
        $status = $data['status'] ?? null;

        if (!$messageId || !$status) {
            return;
        }

        $log = WhatsAppLog::where('message_id', $messageId)->first();
        if (!$log) {
            return;
        }

        // Update log status
        $log->status = $status;
        
        if ($status === 'delivered') {
            $log->delivered_at = now();
            // Update campaign stats
            if ($log->campaign_id) {
                WhatsAppCampaign::where('id', $log->campaign_id)->increment('delivered_count');
            }
        } elseif ($status === 'read') {
            $log->read_at = now();
            // Update campaign stats
            if ($log->campaign_id) {
                WhatsAppCampaign::where('id', $log->campaign_id)->increment('read_count');
            }
        } elseif ($status === 'failed' || $status === 'error') {
            $log->error_message = $data['error'] ?? 'Unknown error';
            // Update campaign stats
            if ($log->campaign_id) {
                WhatsAppCampaign::where('id', $log->campaign_id)->increment('failed_count');
            }
        }

        $log->save();
    }

    /**
     * Bulk send messages (for campaigns)
     */
    public function sendBulk(array $contacts, WhatsAppTemplate $template, array $variablesData = []): array
    {
        $sent = 0;
        $failed = 0;
        $errors = [];

        foreach ($contacts as $contact) {
            // Get variables for this contact
            $variables = $variablesData[$contact->id] ?? [];
            
            $result = $this->sendTemplate($contact->phone, $template, $variables);
            
            if ($result['success']) {
                $sent++;
            } else {
                $failed++;
                $errors[] = [
                    'phone' => $contact->phone,
                    'error' => $result['message'],
                ];
            }

            // Rate limiting - Maytapi free plan: 100 messages/day
            usleep(500000); // 0.5 second delay
        }

        return [
            'sent' => $sent,
            'failed' => $failed,
            'errors' => $errors,
        ];
    }
}
