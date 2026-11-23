<?php

namespace App\Jobs;

use App\Models\EmailCampaign;
use App\Models\EmailRecipient;
use App\Models\EmailLog;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class SendEmailCampaignJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $timeout = 300;
    public $tries = 3;
    public $backoff = [60, 120, 300]; // Retry after 1min, 2min, 5min

    protected $campaign;
    protected $recipient;

    public function __construct(EmailCampaign $campaign, EmailRecipient $recipient)
    {
        $this->campaign = $campaign;
        $this->recipient = $recipient;
        
        // Use different queue for high priority campaigns
        if ($campaign->priority === 'high') {
            $this->onQueue('high-priority');
        } else {
            $this->onQueue('emails');
        }
    }

    public function handle(): void
    {
        try {
            // Replace variables in content
            $htmlContent = $this->replaceVariables($this->campaign->html_content);
            $subject = $this->replaceVariables($this->campaign->subject);

            // Send email
            Mail::send([], [], function ($message) use ($htmlContent, $subject) {
                $message->to($this->recipient->email, $this->recipient->name)
                    ->subject($subject)
                    ->html($htmlContent);
                
                if ($this->campaign->from_email) {
                    $message->from(
                        $this->campaign->from_email,
                        $this->campaign->from_name ?? config('mail.from.name')
                    );
                }
                
                if ($this->campaign->reply_to) {
                    $message->replyTo($this->campaign->reply_to);
                }

                // Add tracking pixel
                $trackingPixel = $this->getTrackingPixel();
                $message->html($htmlContent . $trackingPixel);
            });

            // Log success
            EmailLog::create([
                'campaign_id' => $this->campaign->id,
                'recipient_email' => $this->recipient->email,
                'subject' => $subject,
                'status' => 'sent',
                'sent_at' => now(),
            ]);

            // Update campaign stats
            $this->campaign->increment('sent_count');

        } catch (\Exception $e) {
            // Log failure
            EmailLog::create([
                'campaign_id' => $this->campaign->id,
                'recipient_email' => $this->recipient->email,
                'subject' => $this->campaign->subject,
                'status' => 'failed',
                'error_message' => $e->getMessage(),
            ]);

            $this->campaign->increment('failed_count');

            // Re-throw to trigger retry
            throw $e;
        }
    }

    public function failed(\Throwable $exception): void
    {
        Log::error('Email campaign job failed permanently', [
            'campaign_id' => $this->campaign->id,
            'recipient' => $this->recipient->email,
            'error' => $exception->getMessage(),
        ]);

        // Update final status
        EmailLog::where('campaign_id', $this->campaign->id)
            ->where('recipient_email', $this->recipient->email)
            ->update(['status' => 'failed']);
    }

    private function replaceVariables(string $content): string
    {
        // KRİTİK FİX: Unsubscribe link düzeltildi
        $unsubscribeUrl = route('email.unsubscribe', ['token' => $this->recipient->unsubscribe_token]);
        
        $variables = [
            '{{recipient_name}}' => $this->recipient->name ?? 'Değerli Kullanıcı',
            '{{recipient_email}}' => $this->recipient->email,
            '{{company_name}}' => config('app.name', 'Saatlik İş'),
            '{{current_year}}' => date('Y'),
            '{{unsubscribe_link}}' => $unsubscribeUrl,
        ];

        return str_replace(array_keys($variables), array_values($variables), $content);
    }

    private function getTrackingPixel(): string
    {
        $trackingUrl = route('email.track', [
            'campaign' => $this->campaign->id,
            'recipient' => base64_encode($this->recipient->email),
        ]);

        return sprintf(
            '<img src="%s" width="1" height="1" style="display:none;" alt="" />',
            $trackingUrl
        );
    }
}
