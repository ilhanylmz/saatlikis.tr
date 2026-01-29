<?php

namespace App\Jobs;

use App\Models\BlogPost;
use App\Models\User;
use App\Models\SiteSetting;
use App\Mail\BlogReminderMail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class SendNewBlogPostNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $post;

    /**
     * Create a new job instance.
     */
    public function __construct(BlogPost $post)
    {
        $this->post = $post;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Settings'den giriş/çıkış metinlerini al
        $settings = SiteSetting::where('group', 'blog_reminder')->pluck('value', 'key');
        $intro = $settings['reminder_intro'] ?? "Merhaba,\n\nSizin için harika bir içerik hazırladık. Bu haftanın öne çıkan yazısını aşağıda bulabilirsiniz.";
        $outro = $settings['reminder_outro'] ?? "Daha fazlası için blog sayfamızı ziyaret etmeyi unutmayın.\n\nSevgiler,\nSaatlik İş Ekibi";

        // Aktif abonelere gönder
        \App\Models\NewsletterSubscriber::where('is_active', true)->chunk(100, function ($subscribers) use ($intro, $outro) {
            foreach ($subscribers as $subscriber) {
                try {
                    // Her abone için mail gönder
                    Mail::to($subscriber->email)->send(new BlogReminderMail($intro, $outro, $this->post, $subscriber));
                } catch (\Exception $e) {
                    \Log::error("Blog mail gönderim hatası (Subscriber ID: {$subscriber->id}): " . $e->getMessage());
                }
            }
        });
    }
}
