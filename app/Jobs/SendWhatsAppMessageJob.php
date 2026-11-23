<?php

namespace App\Jobs;

use App\Models\WhatsAppCampaign;
use App\Models\WhatsAppContact;
use App\Models\WhatsAppLog;
use App\Services\WhatsAppService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendWhatsAppMessageJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $tries = 3;
    public $timeout = 60;

    protected $campaign;
    protected $contact;

    public function __construct(WhatsAppCampaign $campaign, WhatsAppContact $contact)
    {
        $this->campaign = $campaign;
        $this->contact = $contact;
    }

    public function handle(WhatsAppService $whatsappService): void
    {
        try {
            // KRİTİK: Kampanya iptal edildiyse gönderme
            if ($this->campaign->status === 'cancelled') {
                Log::info("WhatsApp kampanya iptal edildi, mesaj gönderilmedi: {$this->contact->phone}");
                return;
            }

            // KRİTİK: Opt-out kontrolü
            if ($this->contact->is_opted_out) {
                Log::info("WhatsApp contact opted-out, mesaj gönderilmedi: {$this->contact->phone}");
                $this->campaign->increment('failed_count');
                return;
            }

            // Get template
            $template = $this->campaign->template;
            if (!$template) {
                throw new \Exception('Template bulunamadı');
            }

            // Get variables for this contact
            $variablesData = $this->campaign->variables_data ?? [];
            $variables = $variablesData[$this->contact->id] ?? [];
            
            // Add default variables
            if (empty($variables['name']) && $this->contact->name) {
                $variables['name'] = $this->contact->name;
            }

            // Send message
            $result = $whatsappService->sendTemplate(
                $this->contact->phone,
                $template,
                $variables
            );

            // Create log
            $log = WhatsAppLog::create([
                'campaign_id' => $this->campaign->id,
                'contact_id' => $this->contact->id,
                'phone' => $this->contact->phone,
                'template_id' => $template->id,
                'message_id' => $result['message_id'] ?? null,
                'status' => $result['success'] ? 'sent' : 'failed',
                'error_message' => $result['success'] ? null : $result['message'],
                'sent_at' => now(),
            ]);

            // Update campaign stats
            if ($result['success']) {
                $this->campaign->increment('sent_count');
                Log::info("WhatsApp mesaj gönderildi: {$this->contact->phone} - {$result['message_id']}");
            } else {
                $this->campaign->increment('failed_count');
                Log::error("WhatsApp mesaj gönderilemedi: {$this->contact->phone} - {$result['message']}");
            }

            // Check if all messages sent
            $this->checkCampaignComplete();

        } catch (\Exception $e) {
            Log::error('WhatsApp Job Error: ' . $e->getMessage());
            
            // Create failed log
            WhatsAppLog::create([
                'campaign_id' => $this->campaign->id,
                'contact_id' => $this->contact->id,
                'phone' => $this->contact->phone,
                'template_id' => $this->campaign->template_id,
                'status' => 'failed',
                'error_message' => $e->getMessage(),
                'sent_at' => now(),
            ]);

            $this->campaign->increment('failed_count');
            $this->checkCampaignComplete();
            
            throw $e;
        }
    }

    protected function checkCampaignComplete()
    {
        $campaign = $this->campaign->fresh();
        $totalProcessed = $campaign->sent_count + $campaign->failed_count;
        
        if ($totalProcessed >= $campaign->total_recipients) {
            $campaign->update(['status' => 'sent']);
            Log::info("Kampanya tamamlandı: {$campaign->id}");
        }
    }

    public function failed(\Throwable $exception): void
    {
        Log::error('WhatsApp Job Failed: ' . $exception->getMessage());
        $this->campaign->increment('failed_count');
        $this->checkCampaignComplete();
    }
}
