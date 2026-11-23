<?php

namespace App\Services;

use App\Models\EmailCampaign;
use App\Models\EmailRecipient;
use App\Jobs\SendEmailCampaignJob;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;

class EmailCampaignService
{
    protected $spamProtection;

    public function __construct(SpamProtectionService $spamProtection)
    {
        $this->spamProtection = $spamProtection;
    }

    /**
     * Send campaign using queue system with rate limiting and spam protection
     * KRİTİK GÜVENLİK: Sadece seçilen ve aktif alıcılara gönderir
     */
    public function sendCampaign(EmailCampaign $campaign, array $options = []): array
    {
        // SPAM KONTROLÜ - Kampanya göndermeden önce
        $spamCheck = $this->spamProtection->calculateSpamScore(
            $campaign->subject,
            $campaign->html_content
        );

        if ($spamCheck['score'] > 70) {
            return [
                'success' => false,
                'message' => 'Kampanya spam skoru çok yüksek! Lütfen içeriği düzeltin.',
                'spam_score' => $spamCheck['score'],
                'issues' => $spamCheck['issues'],
            ];
        }

        $batchSize = $options['batch_size'] ?? 100;
        $delayBetweenBatches = $options['delay'] ?? 60;
        $rateLimit = $options['rate_limit'] ?? 50; // Dakikada max 50 email

        // KRİTİK: Get recipients - SADECE options'dan al (controller'dan seçilenleri gönderir)
        if (isset($options['recipients'])) {
            $recipients = $options['recipients'];
        } else {
            // Fallback - eski sistem (kullanılmamalı)
            return [
                'success' => false,
                'message' => 'HATA: Alıcı listesi belirtilmedi!',
            ];
        }

        // KRİTİK GÜVENLİK KONTROL 1: Unsubscribed olanları filtrele
        $recipients = $recipients->filter(function($recipient) {
            return !$recipient->is_unsubscribed;
        });

        // KRİTİK GÜVENLİK KONTROL 2: Sadece aktif olanlar
        $recipients = $recipients->filter(function($recipient) {
            return $recipient->is_active;
        });

        // KRİTİK GÜVENLİK KONTROL 3: Bounce ve complaint kontrolü
        $recipients = $recipients->filter(function($recipient) {
            return $this->spamProtection->checkBounceHistory($recipient->email) &&
                   $this->spamProtection->checkComplaintHistory($recipient->email);
        });

        if ($recipients->isEmpty()) {
            return [
                'success' => false,
                'message' => 'Gönderilecek geçerli alıcı bulunamadı. Tüm alıcılar unsubscribed veya pasif olabilir.',
            ];
        }

        // Update campaign status
        $campaign->update([
            'status' => 'sending',
            'total_recipients' => $recipients->count(),
            'sent_count' => 0,
            'failed_count' => 0,
        ]);

        // Dispatch jobs in batches with rate limiting
        $delay = 0;
        $emailsInCurrentMinute = 0;

        foreach ($recipients->chunk($batchSize) as $batch) {
            foreach ($batch as $recipient) {
                if ($emailsInCurrentMinute >= $rateLimit) {
                    $delay += 60;
                    $emailsInCurrentMinute = 0;
                }

                SendEmailCampaignJob::dispatch($campaign, $recipient)
                    ->delay(now()->addSeconds($delay));

                $emailsInCurrentMinute++;
            }

            $delay += $delayBetweenBatches;
        }

        return [
            'success' => true,
            'message' => "{$recipients->count()} alıcıya gönderim başlatıldı (unsubscribed ve pasifler hariç)",
            'total_recipients' => $recipients->count(),
            'estimated_time' => $delay,
            'spam_score' => $spamCheck['score'],
            'spam_level' => $spamCheck['level'],
        ];
    }

    /**
     * Schedule campaign for future sending
     */
    public function scheduleCampaign(EmailCampaign $campaign, \DateTime $scheduledAt): bool
    {
        $campaign->update([
            'status' => 'scheduled',
            'scheduled_at' => $scheduledAt,
        ]);

        // Schedule the job
        SendEmailCampaignJob::dispatch($campaign)
            ->delay($scheduledAt);

        return true;
    }

    /**
     * Get campaign analytics
     */
    public function getCampaignAnalytics(EmailCampaign $campaign): array
    {
        $logs = $campaign->logs;

        $sent = $logs->where('status', 'sent')->count();
        $failed = $logs->where('status', 'failed')->count();
        $opened = $logs->where('opened_at', '!=', null)->count();
        $clicked = $logs->where('clicked_at', '!=', null)->count();

        $openRate = $sent > 0 ? round(($opened / $sent) * 100, 2) : 0;
        $clickRate = $sent > 0 ? round(($clicked / $sent) * 100, 2) : 0;
        $deliveryRate = $campaign->total_recipients > 0 
            ? round(($sent / $campaign->total_recipients) * 100, 2) 
            : 0;

        return [
            'total_recipients' => $campaign->total_recipients,
            'sent' => $sent,
            'failed' => $failed,
            'opened' => $opened,
            'clicked' => $clicked,
            'open_rate' => $openRate,
            'click_rate' => $clickRate,
            'delivery_rate' => $deliveryRate,
            'bounce_rate' => round((($failed / max($campaign->total_recipients, 1)) * 100), 2),
        ];
    }

    /**
     * Validate email addresses using external service
     */
    public function validateEmailBatch(array $emails): array
    {
        $results = [];
        
        foreach ($emails as $email) {
            $results[$email] = $this->validateEmail($email);
        }

        return $results;
    }

    /**
     * Simple email validation (can be extended with external API)
     */
    private function validateEmail(string $email): array
    {
        // Basic validation
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return [
                'valid' => false,
                'reason' => 'Invalid format',
            ];
        }

        // Check disposable email domains
        $disposableDomains = ['tempmail.com', '10minutemail.com', 'guerrillamail.com'];
        $domain = substr(strrchr($email, "@"), 1);
        
        if (in_array($domain, $disposableDomains)) {
            return [
                'valid' => false,
                'reason' => 'Disposable email',
            ];
        }

        // Check DNS records (MX)
        if (!checkdnsrr($domain, 'MX')) {
            return [
                'valid' => false,
                'reason' => 'No MX records',
            ];
        }

        return [
            'valid' => true,
            'reason' => 'Valid',
        ];
    }

    /**
     * A/B Testing: Create variant campaigns
     */
    public function createABTest(EmailCampaign $campaign, array $variants): array
    {
        $results = [];

        foreach ($variants as $key => $variant) {
            $variantCampaign = $campaign->replicate();
            $variantCampaign->name = $campaign->name . " - Variant {$key}";
            $variantCampaign->subject = $variant['subject'] ?? $campaign->subject;
            $variantCampaign->html_content = $variant['content'] ?? $campaign->html_content;
            $variantCampaign->status = 'draft';
            $variantCampaign->parent_campaign_id = $campaign->id;
            $variantCampaign->save();

            $results[] = $variantCampaign;
        }

        return $results;
    }

    /**
     * Get best performing variant from A/B test
     */
    public function getBestVariant(EmailCampaign $parentCampaign): ?EmailCampaign
    {
        $variants = EmailCampaign::where('parent_campaign_id', $parentCampaign->id)
            ->where('status', 'sent')
            ->get();

        if ($variants->isEmpty()) {
            return null;
        }

        // Find variant with highest open rate
        $bestVariant = null;
        $bestOpenRate = 0;

        foreach ($variants as $variant) {
            $analytics = $this->getCampaignAnalytics($variant);
            if ($analytics['open_rate'] > $bestOpenRate) {
                $bestOpenRate = $analytics['open_rate'];
                $bestVariant = $variant;
            }
        }

        return $bestVariant;
    }

    /**
     * Clean bounced emails from recipient list
     */
    public function cleanBouncedEmails(): int
    {
        $bouncedEmails = EmailLog::where('status', 'bounced')
            ->distinct('recipient_email')
            ->pluck('recipient_email');

        $count = EmailRecipient::whereIn('email', $bouncedEmails)
            ->update(['is_active' => false]);

        return $count;
    }

    /**
     * Get sending statistics
     */
    public function getGlobalStats(): array
    {
        return Cache::remember('email_global_stats', 300, function () {
            return [
                'total_campaigns' => EmailCampaign::count(),
                'total_sent' => EmailLog::where('status', 'sent')->count(),
                'total_failed' => EmailLog::where('status', 'failed')->count(),
                'total_recipients' => EmailRecipient::active()->count(),
                'avg_open_rate' => $this->calculateAverageOpenRate(),
                'avg_click_rate' => $this->calculateAverageClickRate(),
            ];
        });
    }

    private function calculateAverageOpenRate(): float
    {
        $campaigns = EmailCampaign::where('status', 'sent')->get();
        
        if ($campaigns->isEmpty()) {
            return 0;
        }

        $totalOpenRate = 0;
        foreach ($campaigns as $campaign) {
            $analytics = $this->getCampaignAnalytics($campaign);
            $totalOpenRate += $analytics['open_rate'];
        }

        return round($totalOpenRate / $campaigns->count(), 2);
    }

    private function calculateAverageClickRate(): float
    {
        $campaigns = EmailCampaign::where('status', 'sent')->get();
        
        if ($campaigns->isEmpty()) {
            return 0;
        }

        $totalClickRate = 0;
        foreach ($campaigns as $campaign) {
            $analytics = $this->getCampaignAnalytics($campaign);
            $totalClickRate += $analytics['click_rate'];
        }

        return round($totalClickRate / $campaigns->count(), 2);
    }
}
