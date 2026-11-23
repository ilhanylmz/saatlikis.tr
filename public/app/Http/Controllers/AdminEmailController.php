<?php

namespace App\Http\Controllers;

use App\Models\EmailRecipient;
use App\Models\EmailTemplate;
use App\Models\EmailCampaign;
use App\Models\EmailLog;
use App\Models\EmailGroup;
use App\Services\EmailCampaignService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class AdminEmailController extends Controller
{
    protected $campaignService;

    public function __construct(EmailCampaignService $campaignService)
    {
        $this->campaignService = $campaignService;
    }

    // Main Dashboard - All in One
    public function index()
    {
        try {
            $recipients = EmailRecipient::with('groups')->orderBy('created_at', 'desc')->get();
            $templates = EmailTemplate::orderBy('created_at', 'desc')->get();
            $campaigns = EmailCampaign::orderBy('created_at', 'desc')->get();
            $logs = EmailLog::orderBy('sent_at', 'desc')->limit(100)->get();
            $groups = EmailGroup::withCount('recipients')->orderBy('name')->get();

            $stats = [
                'totalRecipients' => EmailRecipient::count(),
                'activeRecipients' => EmailRecipient::where('is_active', true)->count(),
                'totalTemplates' => EmailTemplate::count(),
                'totalCampaigns' => EmailCampaign::count(),
                'sentCampaigns' => EmailCampaign::where('status', 'sent')->count(),
                'deliveryRate' => $this->calculateDeliveryRate(),
                'totalGroups' => EmailGroup::count(),
                'unsubscribed' => EmailRecipient::where('is_unsubscribed', true)->count(),
            ];

            return Inertia::render('Admin/EmailManager', [
                'recipients' => $recipients,
                'templates' => $templates,
                'campaigns' => $campaigns,
                'logs' => $logs,
                'groups' => $groups,
                'stats' => $stats,
            ]);
        } catch (\Exception $e) {
            \Log::error('Email Index Error: ' . $e->getMessage());
            
            return Inertia::render('Admin/EmailManager', [
                'recipients' => [],
                'templates' => [],
                'campaigns' => [],
                'logs' => [],
                'groups' => [],
                'stats' => [
                    'totalRecipients' => 0,
                    'activeRecipients' => 0,
                    'totalTemplates' => 0,
                    'totalCampaigns' => 0,
                    'sentCampaigns' => 0,
                    'deliveryRate' => 0,
                    'totalGroups' => 0,
                ],
            ]);
        }
    }

    private function calculateDeliveryRate()
    {
        try {
            $total = EmailLog::count();
            if ($total === 0) return 0;
            
            $sent = EmailLog::where('status', 'sent')->count();
            return round(($sent / $total) * 100, 1);
        } catch (\Exception $e) {
            return 0;
        }
    }

    // Recipients Management
    public function recipients()
    {
        $recipients = EmailRecipient::orderBy('created_at', 'desc')->paginate(50);
        $stats = [
            'total' => EmailRecipient::count(),
            'active' => EmailRecipient::active()->count(),
            'inactive' => EmailRecipient::where('is_active', false)->count(),
            'unsubscribed' => EmailRecipient::where('is_unsubscribed', true)->count(),
        ];

        return Inertia::render('Admin/Email/Recipients', [
            'recipients' => $recipients,
            'stats' => $stats,
        ]);
    }

    public function storeRecipient(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'name' => 'nullable|string|max:255',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
        ]);

        // Email zaten var mı kontrol et
        $existingRecipient = EmailRecipient::where('email', $validated['email'])->first();

        if ($existingRecipient) {
            // Eğer unsubscribed ise, tekrar aktif hale getir
            if ($existingRecipient->is_unsubscribed) {
                $existingRecipient->update([
                    'is_unsubscribed' => false,
                    'is_active' => true,
                    'name' => $validated['name'] ?? $existingRecipient->name,
                    'tags' => $validated['tags'] ?? $existingRecipient->tags,
                    'notes' => $validated['notes'] ?? $existingRecipient->notes,
                ]);
                return back()->with('success', 'Alıcı tekrar aktif hale getirildi.');
            } else {
                // Zaten aktif, hata ver
                return back()->withErrors(['email' => 'Bu email adresi zaten kayıtlı.']);
            }
        }

        // Yeni alıcı oluştur
        $recipient = EmailRecipient::create($validated);

        return back()->with('success', 'Alıcı başarıyla eklendi.');
    }

    public function updateRecipient(Request $request, $id)
    {
        $recipient = EmailRecipient::findOrFail($id);

        $validated = $request->validate([
            'email' => 'required|email|unique:email_recipients,email,' . $id,
            'name' => 'nullable|string|max:255',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
            'is_active' => 'nullable|boolean',
        ]);

        $recipient->update($validated);

        return back()->with('success', 'Alıcı güncellendi.');
    }

    public function deleteRecipient($id)
    {
        EmailRecipient::findOrFail($id)->delete();
        return back()->with('success', 'Alıcı silindi.');
    }

    public function bulkImportRecipients(Request $request)
    {
        $request->validate([
            'emails' => 'required|string',
            'tags' => 'nullable|array',
        ]);

        $emails = array_filter(array_map('trim', explode("\n", $request->emails)));
        $imported = 0;
        $skipped = 0;
        $reactivated = 0;

        foreach ($emails as $email) {
            if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $existingRecipient = EmailRecipient::where('email', $email)->first();
                
                if (!$existingRecipient) {
                    // Yeni alıcı oluştur
                    EmailRecipient::create([
                        'email' => $email,
                        'tags' => $request->tags ?? [],
                    ]);
                    $imported++;
                } elseif ($existingRecipient->is_unsubscribed) {
                    // Unsubscribed ise tekrar aktif hale getir
                    $existingRecipient->update([
                        'is_unsubscribed' => false,
                        'is_active' => true,
                        'tags' => array_unique(array_merge($existingRecipient->tags ?? [], $request->tags ?? [])),
                    ]);
                    $reactivated++;
                } else {
                    // Zaten aktif
                    $skipped++;
                }
            }
        }

        $message = "{$imported} alıcı eklendi";
        if ($reactivated > 0) {
            $message .= ", {$reactivated} alıcı tekrar aktif edildi";
        }
        if ($skipped > 0) {
            $message .= ", {$skipped} zaten mevcut";
        }

        return back()->with('success', $message);
    }

    // Templates Management
    public function templates()
    {
        $templates = EmailTemplate::orderBy('created_at', 'desc')->get();
        
        return Inertia::render('Admin/Email/Templates', [
            'templates' => $templates,
        ]);
    }

    public function storeTemplate(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'html_content' => 'required|string',
            'plain_content' => 'nullable|string',
            'category' => 'required|in:general,marketing,transactional',
        ]);

        EmailTemplate::create($validated);

        return back()->with('success', 'Şablon oluşturuldu.');
    }

    public function updateTemplate(Request $request, $id)
    {
        $template = EmailTemplate::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'html_content' => 'required|string',
            'plain_content' => 'nullable|string',
            'category' => 'required|in:general,marketing,transactional',
            'is_active' => 'nullable|boolean',
        ]);

        $template->update($validated);

        return back()->with('success', 'Şablon güncellendi.');
    }

    public function deleteTemplate($id)
    {
        EmailTemplate::findOrFail($id)->delete();
        return back()->with('success', 'Şablon silindi.');
    }

    // Campaign Management
    public function campaigns()
    {
        $campaigns = EmailCampaign::with('logs')->orderBy('created_at', 'desc')->paginate(20);
        
        return Inertia::render('Admin/Email/Campaigns', [
            'campaigns' => $campaigns,
        ]);
    }

    public function createCampaign()
    {
        $recipients = EmailRecipient::orderBy('email')->get(); // Tümünü çek, frontend filtreler
        $templates = EmailTemplate::active()->get();
        $groups = EmailGroup::withCount('recipients')->get();
        
        return Inertia::render('Admin/Email/CampaignEditor', [
            'recipients' => $recipients,
            'templates' => $templates,
            'groups' => $groups,
            'campaign' => null,
        ]);
    }

    public function storeCampaign(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'html_content' => 'required|string',
            'plain_content' => 'nullable|string',
            'from_email' => 'nullable|email',
            'from_name' => 'nullable|string|max:255',
            'reply_to' => 'nullable|email',
            'selected_recipients' => 'nullable|array',
            'selected_groups' => 'nullable|array',
            'scheduled_at' => 'nullable|date',
        ]);

        $campaign = EmailCampaign::create([
            'name' => $validated['name'],
            'subject' => $validated['subject'],
            'html_content' => $validated['html_content'],
            'plain_content' => $validated['plain_content'] ?? null,
            'from_email' => $validated['from_email'] ?? config('mail.from.address'),
            'from_name' => $validated['from_name'] ?? config('mail.from.name'),
            'reply_to' => $validated['reply_to'] ?? null,
            'recipient_filter' => [
                'selected_recipients' => $validated['selected_recipients'] ?? [],
                'selected_groups' => $validated['selected_groups'] ?? [],
            ],
            'scheduled_at' => $validated['scheduled_at'] ?? null,
            'status' => 'draft',
        ]);

        return redirect()->route('admin.email.index')->with('success', 'Kampanya oluşturuldu.');
    }

    public function editCampaign($id)
    {
        $campaign = EmailCampaign::findOrFail($id);
        $recipients = EmailRecipient::orderBy('email')->get(); // Tümünü çek, frontend filtreler
        $templates = EmailTemplate::active()->get();
        $groups = EmailGroup::withCount('recipients')->get();
        
        // Parse recipient filter
        $recipientFilter = $campaign->recipient_filter ?? [];
        $campaign->selected_recipients = $recipientFilter['selected_recipients'] ?? [];
        $campaign->selected_groups = $recipientFilter['selected_groups'] ?? [];
        
        return Inertia::render('Admin/Email/CampaignEditor', [
            'campaign' => $campaign,
            'recipients' => $recipients,
            'templates' => $templates,
            'groups' => $groups,
        ]);
    }

    public function updateCampaign(Request $request, $id)
    {
        $campaign = EmailCampaign::findOrFail($id);

        // KRİTİK FİX: Gönderilmiş kampanyalar da düzenlenebilir
        // Sadece şu anda gönderilmekte olanlar engellensin
        if ($campaign->status === 'sending') {
            return back()->withErrors(['error' => 'Kampanya şu anda gönderiliyor. Lütfen bekleyin.']);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'html_content' => 'required|string',
            'plain_content' => 'nullable|string',
            'from_email' => 'nullable|email',
            'from_name' => 'nullable|string|max:255',
            'reply_to' => 'nullable|email',
            'selected_recipients' => 'nullable|array',
            'selected_groups' => 'nullable|array',
            'scheduled_at' => 'nullable|date',
        ]);

        $campaign->update([
            'name' => $validated['name'],
            'subject' => $validated['subject'],
            'html_content' => $validated['html_content'],
            'plain_content' => $validated['plain_content'] ?? null,
            'from_email' => $validated['from_email'] ?? config('mail.from.address'),
            'from_name' => $validated['from_name'] ?? config('mail.from.name'),
            'reply_to' => $validated['reply_to'] ?? null,
            'recipient_filter' => [
                'selected_recipients' => $validated['selected_recipients'] ?? [],
                'selected_groups' => $validated['selected_groups'] ?? [],
            ],
            'scheduled_at' => $validated['scheduled_at'] ?? null,
            'status' => 'draft', // Düzenlenince tekrar draft yap
        ]);

        return back()->with('success', 'Kampanya güncellendi. Tekrar gönderebilirsiniz.');
    }

    public function deleteCampaign($id)
    {
        $campaign = EmailCampaign::findOrFail($id);
        
        if ($campaign->status === 'sending') {
            return back()->withErrors(['error' => 'Gönderilmekte olan kampanya silinemez.']);
        }

        $campaign->delete();
        return back()->with('success', 'Kampanya silindi.');
    }

    public function duplicateCampaign($id)
    {
        $campaign = EmailCampaign::findOrFail($id);
        
        $newCampaign = $campaign->replicate();
        $newCampaign->name = $campaign->name . ' (Kopya)';
        $newCampaign->status = 'draft';
        $newCampaign->sent_at = null;
        $newCampaign->sent_count = 0;
        $newCampaign->failed_count = 0;
        $newCampaign->opened_count = 0;
        $newCampaign->clicked_count = 0;
        $newCampaign->save();

        return back()->with('success', 'Kampanya kopyalandı. Şimdi düzenleyip tekrar gönderebilirsiniz.');
    }

    public function sendTestEmail(Request $request, $id)
    {
        $campaign = EmailCampaign::findOrFail($id);
        
        $request->validate([
            'test_email' => 'required|email',
        ]);

        try {
            Mail::send([], [], function ($message) use ($campaign, $request) {
                $message->to($request->test_email)
                    ->subject('[TEST] ' . $campaign->subject)
                    ->html($campaign->html_content);
                
                if ($campaign->from_email) {
                    $message->from($campaign->from_email, $campaign->from_name ?? config('mail.from.name'));
                }
                
                if ($campaign->reply_to) {
                    $message->replyTo($campaign->reply_to);
                }
            });

            return back()->with('success', 'Test emaili gönderildi: ' . $request->test_email);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Email gönderilemedi: ' . $e->getMessage()]);
        }
    }

    public function sendCampaign($id)
    {
        $campaign = EmailCampaign::findOrFail($id);

        // KRİTİK: Gönderilmiş kampanyalar tekrar gönderilebilir (status kontrolü kaldırıldı)
        // Sadece şu anda gönderilmekte olanlar engellensin
        if ($campaign->status === 'sending') {
            return back()->withErrors(['error' => 'Kampanya şu anda gönderiliyor. Lütfen bekleyin.']);
        }

        // Seçilen alıcıları al
        $recipientFilter = $campaign->recipient_filter ?? [];
        $selectedRecipientIds = $recipientFilter['selected_recipients'] ?? [];
        $selectedGroupIds = $recipientFilter['selected_groups'] ?? [];

        // KRİTİK GÜVENLİK KONTROL 1: Seçilen alıcıları topla
        $recipients = collect();

        // Bireysel seçilen alıcılar
        if (!empty($selectedRecipientIds)) {
            $individualRecipients = EmailRecipient::whereIn('id', $selectedRecipientIds)
                ->where('is_active', true)
                ->where('is_unsubscribed', false) // KRİTİK: Unsubscribed olanları hariç tut
                ->get();
            $recipients = $recipients->merge($individualRecipients);
        }

        // Grup alıcıları
        if (!empty($selectedGroupIds)) {
            $groupRecipients = EmailRecipient::whereHas('groups', function($q) use ($selectedGroupIds) {
                $q->whereIn('email_groups.id', $selectedGroupIds);
            })
            ->where('is_active', true)
            ->where('is_unsubscribed', false) // KRİTİK: Unsubscribed olanları hariç tut
            ->get();
            $recipients = $recipients->merge($groupRecipients);
        }

        // KRİTİK GÜVENLİK KONTROL 2: Eğer hiç alıcı seçilmemişse HATA
        if ($recipients->isEmpty()) {
            return back()->withErrors(['error' => '⚠️ HİÇ ALICI SEÇİLMEMİŞ veya tüm seçilenler unsubscribed/pasif! Lütfen en az 1 aktif alıcı seçin.']);
        }

        // KRİTİK GÜVENLİK KONTROL 3: Duplicate'leri temizle
        $recipients = $recipients->unique('id');

        // KRİTİK GÜVENLİK KONTROL 4: Son kontrol - unsubscribed ve pasif olanları filtrele
        $recipients = $recipients->filter(function($recipient) {
            return $recipient->is_active && !$recipient->is_unsubscribed;
        });

        if ($recipients->isEmpty()) {
            return back()->withErrors(['error' => '⚠️ Tüm seçilen alıcılar unsubscribed veya pasif! Gönderim yapılamaz.']);
        }

        // Use service for queue-based sending
        $result = $this->campaignService->sendCampaign($campaign, [
            'recipients' => $recipients, // KRİTİK: Sadece seçilen, aktif ve unsubscribed olmayan alıcıları gönder
            'batch_size' => 100,
            'delay' => 30,
            'rate_limit' => 50,
        ]);

        if ($result['success']) {
            return back()->with('success', '✅ ' . $result['message']);
        }

        return back()->withErrors(['error' => '❌ ' . $result['message']]);
    }

    public function cancelCampaign($id)
    {
        $campaign = EmailCampaign::findOrFail($id);

        if ($campaign->status !== 'sending') {
            return back()->withErrors(['error' => 'Sadece gönderilmekte olan kampanyalar iptal edilebilir.']);
        }

        // Status'u cancelled yap
        $campaign->update(['status' => 'cancelled']);

        // Queue'daki bekleyen job'ları iptal et (Laravel Horizon kullanıyorsanız)
        // Artisan::call('queue:flush');

        return back()->with('success', 'Kampanya iptal edildi. Bekleyen emailler gönderilmeyecek.');
    }

    // Campaign Analytics
    public function campaignAnalytics($id)
    {
        $campaign = EmailCampaign::with('logs')->findOrFail($id);
        $analytics = $this->campaignService->getCampaignAnalytics($campaign);

        return Inertia::render('Admin/Email/CampaignAnalytics', [
            'campaign' => $campaign,
            'analytics' => $analytics,
        ]);
    }

    // Email Tracking
    public function trackOpen(Request $request, $campaignId, $recipientHash)
    {
        try {
            $email = base64_decode($recipientHash);
            
            EmailLog::where('campaign_id', $campaignId)
                ->where('recipient_email', $email)
                ->whereNull('opened_at')
                ->update([
                    'opened_at' => now(),
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                ]);

            // Update campaign stats
            $campaign = EmailCampaign::find($campaignId);
            if ($campaign) {
                $campaign->increment('opened_count');
            }

        } catch (\Exception $e) {
            // Silent fail
        }

        // Return 1x1 transparent pixel
        return response(base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'))
            ->header('Content-Type', 'image/gif')
            ->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
            ->header('Pragma', 'no-cache');
    }

    public function trackClick(Request $request, $campaignId, $recipientHash)
    {
        try {
            $email = base64_decode($recipientHash);
            
            EmailLog::where('campaign_id', $campaignId)
                ->where('recipient_email', $email)
                ->whereNull('clicked_at')
                ->update([
                    'clicked_at' => now(),
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                ]);

            // Update campaign stats
            $campaign = EmailCampaign::find($campaignId);
            if ($campaign) {
                $campaign->increment('clicked_count');
            }

        } catch (\Exception $e) {
            // Silent fail
        }

        // Redirect to target URL
        return redirect($request->query('url', '/'));
    }

    // Global Dashboard
    public function dashboard()
    {
        $stats = $this->campaignService->getGlobalStats();
        
        $recentCampaigns = EmailCampaign::with('logs')
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get()
            ->map(function ($campaign) {
                return [
                    'id' => $campaign->id,
                    'name' => $campaign->name,
                    'status' => $campaign->status,
                    'analytics' => $this->campaignService->getCampaignAnalytics($campaign),
                ];
            });

        return Inertia::render('Admin/Email/Dashboard', [
            'stats' => $stats,
            'recentCampaigns' => $recentCampaigns,
        ]);
    }

    // Clean bounced emails
    public function cleanBounced()
    {
        $count = $this->campaignService->cleanBouncedEmails();
        
        return back()->with('success', "{$count} bounced email deactivated.");
    }

    // Email Logs
    public function logs(Request $request)
    {
        $range = $request->input('range', '7d');
        $startDate = $this->getStartDate($range);
        
        $logs = EmailLog::with('campaign')
            ->where('created_at', '>=', $startDate)
            ->orderBy('created_at', 'desc')
            ->paginate(100);
        
        $stats = [
            'total' => EmailLog::where('created_at', '>=', $startDate)->count(),
            'sent' => EmailLog::where('created_at', '>=', $startDate)->sent()->count(),
            'failed' => EmailLog::where('created_at', '>=', $startDate)->failed()->count(),
        ];

        return Inertia::render('Admin/Email/Logs', [
            'logs' => $logs,
            'stats' => $stats,
            'dateRange' => $range,
        ]);
    }

    private function getStartDate($period = '7d')
    {
        return match ($period) {
            'today', '1d' => \Carbon\Carbon::today(),
            '7d' => \Carbon\Carbon::now()->subDays(7),
            '30d' => \Carbon\Carbon::now()->subDays(30),
            '90d' => \Carbon\Carbon::now()->subDays(90),
            'all' => \Carbon\Carbon::now()->subYears(5),
            default => \Carbon\Carbon::now()->subDays(7),
        };
    }

    // Unsubscribe
    public function unsubscribeConfirm($token)
    {
        $recipient = EmailRecipient::where('unsubscribe_token', $token)->first();

        if (!$recipient) {
            return redirect()->route('home')->with('error', 'Geçersiz abonelik bağlantısı.');
        }

        return Inertia::render('Email/UnsubscribeConfirm', [
            'token' => $token,
            'email' => $recipient->email
        ]);
    }

    public function unsubscribe($token)
    {
        $recipient = EmailRecipient::where('unsubscribe_token', $token)->first();

        if (!$recipient) {
            return redirect()->route('home')->with('error', 'Geçersiz abonelik bağlantısı.');
        }

        $recipient->update(['is_active' => false]);

        return Inertia::render('Email/Unsubscribed', [
            'email' => $recipient->email
        ]);
    }

    // Group Management
    public function storeGroup(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'color' => 'required|string|max:7',
            'description' => 'nullable|string',
        ]);

        $group = EmailGroup::create($validated);

        return back()->with('success', 'Grup oluşturuldu.');
    }

    public function updateGroup(Request $request, $id)
    {
        $group = EmailGroup::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'color' => 'required|string|max:7',
            'description' => 'nullable|string',
        ]);

        $group->update($validated);

        return back()->with('success', 'Grup güncellendi.');
    }

    public function deleteGroup($id)
    {
        EmailGroup::findOrFail($id)->delete();
        return back()->with('success', 'Grup silindi.');
    }

    public function addRecipientsToGroup(Request $request, $groupId)
    {
        $group = EmailGroup::findOrFail($groupId);
        
        $validated = $request->validate([
            'recipient_ids' => 'required|array',
            'recipient_ids.*' => 'exists:email_recipients,id',
        ]);

        $group->recipients()->syncWithoutDetaching($validated['recipient_ids']);
        $group->updateRecipientCount();

        return back()->with('success', count($validated['recipient_ids']) . ' alıcı gruba eklendi.');
    }

    public function removeRecipientFromGroup($groupId, $recipientId)
    {
        $group = EmailGroup::findOrFail($groupId);
        $group->recipients()->detach($recipientId);
        $group->updateRecipientCount();

        return back()->with('success', 'Alıcı gruptan çıkarıldı.');
    }

    public function sendToGroup(Request $request, $groupId)
    {
        $group = EmailGroup::with('recipients')->findOrFail($groupId);
        
        $validated = $request->validate([
            'subject' => 'required|string|max:255',
            'html_content' => 'required|string',
            'from_email' => 'nullable|email',
            'from_name' => 'nullable|string|max:255',
        ]);

        // Create campaign for this group
        $campaign = EmailCampaign::create([
            'name' => 'Grup Gönderimi: ' . $group->name,
            'subject' => $validated['subject'],
            'html_content' => $validated['html_content'],
            'from_email' => $validated['from_email'] ?? config('mail.from.address'),
            'from_name' => $validated['from_name'] ?? config('mail.from.name'),
            'status' => 'draft',
        ]);

        // Send to group recipients
        $result = $this->campaignService->sendCampaign($campaign, [
            'recipients' => $group->recipients()->active()->get(),
        ]);

        if ($result['success']) {
            return back()->with('success', 'Gruba email gönderimi başlatıldı.');
        }

        return back()->withErrors(['error' => $result['message']]);
    }
}
