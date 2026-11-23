<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\SiteSetting;
use App\Models\BlogPost;
use Illuminate\Support\Facades\Mail;
use App\Mail\BlogReminderMail;

class AdminBlogReminderController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $settings = SiteSetting::where('group', 'blog_reminder')->pluck('value', 'key');
        $latestPosts = BlogPost::published()->latest()->take(10)->get(['id', 'title', 'published_at', 'image', 'excerpt', 'category']);
        $subscribers = \App\Models\NewsletterSubscriber::latest()->paginate(20);

        
        return Inertia::render('Admin/BlogReminder', [
            'reminderSettings' => [
                'intro' => $settings['reminder_intro'] ?? "Merhaba,\n\nSizin için harika bir içerik hazırladık. Bu haftanın öne çıkan yazısını aşağıda bulabilirsiniz.",
                'outro' => $settings['reminder_outro'] ?? "Daha fazlası için blog sayfamızı ziyaret etmeyi unutmayın.\n\nSevgiler,\nSaatlik İş Ekibi",
                'featured_post_id' => $settings['reminder_featured_post_id'] ?? null,
            ],
            'latestPosts' => $latestPosts,
            'subscribers' => $subscribers
        ]);
    }

    public function update(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $data = $request->validate([
            'intro' => 'required|string',
            'outro' => 'nullable|string',
            'featured_post_id' => 'nullable|exists:blog_posts,id',
        ]);

        $settings = [
            'reminder_intro' => $data['intro'],
            'reminder_outro' => $data['outro'],
            'reminder_featured_post_id' => $data['featured_post_id'],
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                [
                    'value' => $value,
                    'group' => 'blog_reminder',
                    'type' => 'text'
                ]
            );
        }

        return redirect()->back()->with('success', 'Hatırlatıcı ayarları başarıyla kaydedildi.');
    }

    public function send(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $settings = SiteSetting::where('group', 'blog_reminder')->pluck('value', 'key');
        
        $intro = $settings['reminder_intro'] ?? '';
        $outro = $settings['reminder_outro'] ?? '';
        $postId = $settings['reminder_featured_post_id'] ?? null;
        
        $post = null;
        if ($postId) {
            $post = BlogPost::find($postId);
        }

        // Fallback or error if no post selected? 
        // For now, if no post is selected, we might just send the text, or we could require it.
        // Let's assume the template handles null post gracefully or we just pass it.

        $targetEmail = config('mail.from.address');
        
        try {
            Mail::to($targetEmail)->send(new BlogReminderMail($intro, $outro, $post));
            return redirect()->back()->with('success', 'Test hatırlatma maili başarıyla gönderildi: ' . $targetEmail);
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Mail gönderilirken hata oluştu: ' . $e->getMessage());
        }
    }
}
