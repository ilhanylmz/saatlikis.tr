<?php

namespace App\Jobs;

use App\Models\Campaign;
use App\Mail\CampaignMail;
use App\Models\NewsletterSubscriber;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class SendCampaignJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $campaign;
    protected $targetSubscriberId;

    public function __construct(Campaign $campaign, $targetSubscriberId = null)
    {
        $this->campaign = $campaign;
        $this->targetSubscriberId = $targetSubscriberId;
    }

    public function handle(): void
    {
        if ($this->targetSubscriberId) {
            // Single test send
            $subscriber = NewsletterSubscriber::find($this->targetSubscriberId);
            if ($subscriber) {
                Mail::to($subscriber->email)->send(new CampaignMail($this->campaign, $subscriber));
            }
            return;
        }

        // Bulk send
        $this->campaign->update(['status' => 'sending']);
        $totalFailed = 0;

        NewsletterSubscriber::where('is_active', true)->chunk(50, function ($subscribers) use (&$totalFailed) {
            foreach ($subscribers as $subscriber) {
                try {
                    Mail::to($subscriber->email)->send(new CampaignMail($this->campaign, $subscriber));
                    // Atomik increment — race condition önlenir
                    Campaign::where('id', $this->campaign->id)->increment('total_sent');
                } catch (\Exception $e) {
                    $totalFailed++;
                    \Log::error("Campaign send error (Subscriber ID: {$subscriber->id}): " . $e->getMessage());
                }
            }
        });

        $this->campaign->update([
            'status' => $totalFailed > 0 && $this->campaign->fresh()->total_sent === 0 ? 'failed' : 'completed',
            'sent_at' => now(),
        ]);
    }
}
