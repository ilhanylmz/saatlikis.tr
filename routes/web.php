<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\JobController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\AdminController;

// Cache temizleme route'u (development için)
Route::get('/clear-cache-jobs', function () {
    \Illuminate\Support\Facades\Cache::forget('jobs_api_data');
    return response()->json([
        'success' => true,
        'message' => 'Jobs cache cleared successfully!'
    ]);
});

Route::get('/', [JobController::class, 'home'])->name('home');
Route::post('/api/track', [AdminController::class, 'trackEvent'])->middleware('throttle:track')->name('api.track');

// Arkadaşını davet et bağlantıları: /davet/{KOD}/ios|android → mağaza.
// Platform verilmezse cihaza göre seçilir; masaüstünde ana sayfaya gider.
Route::get('/davet/{code}/{platform?}', function (string $code, ?string $platform = null) {
    $code = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $code));
    $ios = 'https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr';
    $android = 'https://play.google.com/store/apps/details?id=com.saatlikis.tr'
        . '&referrer=' . rawurlencode("utm_source=referral&utm_content={$code}");

    if (!$platform) {
        $ua = strtolower((string) request()->userAgent());
        $platform = str_contains($ua, 'iphone') || str_contains($ua, 'ipad') ? 'ios'
            : (str_contains($ua, 'android') ? 'android' : null);
    }

    return match ($platform) {
        'ios' => redirect()->away($ios),
        'android' => redirect()->away($android),
        default => redirect('/'),
    };
})->where(['code' => '[A-Za-z0-9]{4,12}', 'platform' => 'ios|android'])->name('referral.redirect');

Route::get('/ilanlar', [JobController::class, 'index'])->name('jobs.index');

// SEO-friendly ilan detay: /ilanlar/{brand}/{title-slug-ID}
Route::get('/ilanlar/{brandSlug}/{titleSlug}', [JobController::class, 'showBySlug'])->name('jobs.show')
    ->where(['brandSlug' => '[a-z0-9-]+', 'titleSlug' => '[a-z0-9-]+-\d+']);

// SEO-friendly temiz URL'ler: Şehir + İlçe bazlı iş ilanları
Route::get('/{citySlug}-is-ilanlari/{districtSlug}-ilcesi', [JobController::class, 'indexByCityAndDistrict'])->name('jobs.city.district')
    ->where(['citySlug' => '[a-z]+', 'districtSlug' => '[a-z-]+']);

// SEO-friendly temiz URL'ler: Şehir + Kategori bazlı iş ilanları
Route::get('/{citySlug}-is-ilanlari/{categorySlug}', [JobController::class, 'indexByCityAndCategory'])->name('jobs.city.category')
    ->where(['citySlug' => '[a-z]+', 'categorySlug' => '[a-z0-9-]+']);

// SEO-friendly temiz URL'ler: Şehir bazlı iş ilanları
Route::get('/{citySlug}-is-ilanlari', [JobController::class, 'indexByCity'])->name('jobs.city')
    ->where('citySlug', '[a-z]+');

// SEO-friendly temiz URL'ler: Kategori bazlı iş ilanları
Route::get('/{categorySlug}-ilanlari', [JobController::class, 'indexByCategory'])->name('jobs.category')
    ->where('categorySlug', '[a-z0-9-]+'); // sektörler panelden; bilinmeyen adres 404, eski adres 301

// SEO-friendly temiz URL'ler: Pozisyon bazlı iş ilanları
Route::get('/pozisyon/{positionSlug}', [JobController::class, 'indexByPosition'])->name('jobs.position');
Route::get('/hakkimizda', function () { return Inertia::render('AboutUs'); });
Route::get('/sss', [\App\Http\Controllers\FaqController::class, 'index'])->name('faq');
Route::get('/iletisim', function () { return Inertia::render('Contact'); });
Route::get('/kullanim-kosullari', [JobController::class, 'legalPage'])->defaults('slug', 'legal-terms')->name('terms');
Route::get('/gizlilik-politikasi', function () { return Inertia::render('Legal/GizlilikPolitikasi'); })->name('privacy');
Route::get('/kvkk', function () { return Inertia::render('Legal/KVKK'); })->name('kvkk');
Route::get('/aydinlatma-metni', function () { return Inertia::render('Legal/AydinlatmaMetni'); })->name('aydinlatma');
Route::get('/cerez-politikasi', function () { return Inertia::render('Legal/CookiePolicy'); })->name('cookies');
Route::get('/mesafeli-satis-sozlesmesi', function () { return Inertia::render('Legal/MesafeliSatis'); })->name('mesafeli-satis');
Route::get('/teslimat-iade', function () { return Inertia::render('Legal/TeslimatIade'); })->name('teslimat-iade');
Route::get('/ssl-sertifikasi', function () { return Inertia::render('Legal/SSLSertifikasi'); })->name('ssl');
Route::get('/legal/download/{slug}', [\App\Http\Controllers\LegalDocumentController::class, 'download'])->name('legal.download');
Route::get('/sitemap.xml', [\App\Http\Controllers\SitemapController::class, 'sitemapIndex']);
Route::get('/sitemap-pages.xml', [\App\Http\Controllers\SitemapController::class, 'sitemapPages']);
Route::get('/sitemap-jobs.xml', [\App\Http\Controllers\SitemapController::class, 'sitemapJobs']);
Route::get('/sitemap-blog.xml', [\App\Http\Controllers\SitemapController::class, 'sitemapBlog']);
Route::get('/sitemap-districts.xml', [\App\Http\Controllers\SitemapController::class, 'sitemapDistricts']);
Route::get('/sitemap-all.xml', [\App\Http\Controllers\SitemapController::class, 'index']);
Route::get('/robots.txt', [\App\Http\Controllers\SitemapController::class, 'robots']);
Route::get('/firma/{id}', function () { abort(404); });
Route::get('/404-test', function () { return Inertia::render('Errors/404'); });
Route::get('/bakim', function () { return Inertia::render('Errors/UnderConstruction'); });

Route::post('/newsletter/subscribe', [\App\Http\Controllers\NewsletterController::class, 'subscribe'])->middleware('throttle:newsletter')->name('newsletter.subscribe');
Route::get('/newsletter/unsubscribe/{token}', [\App\Http\Controllers\NewsletterController::class, 'unsubscribeConfirm'])->name('newsletter.unsubscribe');
Route::post('/newsletter/unsubscribe/{token}', [\App\Http\Controllers\NewsletterController::class, 'unsubscribe'])->name('newsletter.unsubscribe.confirm');

// WhatsApp Webhook (Public - No Auth)
Route::post('/webhook/whatsapp/maytapi', [\App\Http\Controllers\WhatsAppWebhookController::class, 'handleMaytapi'])->name('webhook.whatsapp.maytapi');
Route::get('/webhook/whatsapp/maytapi', [\App\Http\Controllers\WhatsAppWebhookController::class, 'info'])->name('webhook.whatsapp.info');

Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/etiket/{tag}', [BlogController::class, 'byTag'])->name('blog.tag');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::prefix('admin')->group(function () {
    // Redirect /admin to /admin/login
    Route::get('/', function() {
        if (session('is_admin')) {
            return redirect()->route('admin.dashboard');
        }
        return redirect()->route('admin.login');
    });
    
    Route::get('/login', [AdminController::class, 'login'])->name('admin.login');
    Route::post('/login', [AdminController::class, 'authenticate'])->name('admin.authenticate');

    // Tüm admin route'ları middleware ile korunuyor
    Route::middleware('admin.auth')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
        Route::get('/analytics', [AdminController::class, 'analytics'])->name('admin.analytics');
        Route::get('/analytics/advanced', [\App\Http\Controllers\AdminAnalyticsController::class, 'index'])->name('admin.analytics.advanced');
        Route::get('/dashboard/ai-summary', [\App\Http\Controllers\Admin\DashboardAIController::class, 'getSummary'])->name('admin.dashboard.ai-summary');
        Route::post('/logout', [AdminController::class, 'logout'])->name('admin.logout');
        
        // Site Settings Routes
        Route::get('/settings', [\App\Http\Controllers\AdminSettingsController::class, 'index'])->name('admin.settings.index');
        Route::post('/settings', [\App\Http\Controllers\AdminSettingsController::class, 'update'])->name('admin.settings.update');
        
        // Footer Settings Routes
        Route::get('/footer', [\App\Http\Controllers\AdminFooterController::class, 'index'])->name('admin.footer.index');
        Route::post('/footer', [\App\Http\Controllers\AdminFooterController::class, 'update'])->name('admin.footer.update');
        
        // Backup Routes
        Route::get('/backup', [\App\Http\Controllers\AdminBackupController::class, 'index'])->name('admin.backup.index');
        Route::post('/backup/database', [\App\Http\Controllers\AdminBackupController::class, 'createDatabaseBackup'])->name('admin.backup.database');
        Route::post('/backup/full', [\App\Http\Controllers\AdminBackupController::class, 'createFullBackup'])->name('admin.backup.full');
        Route::get('/backup/download/{filename}', [\App\Http\Controllers\AdminBackupController::class, 'download'])->name('admin.backup.download');
        Route::delete('/backup/delete/{filename}', [\App\Http\Controllers\AdminBackupController::class, 'delete'])->name('admin.backup.delete');
        
        // Export Routes
        Route::get('/export/dashboard/pdf', [\App\Http\Controllers\AdminExportController::class, 'exportDashboardPDF'])->name('admin.export.dashboard.pdf');
        Route::get('/export/dashboard/excel', [\App\Http\Controllers\AdminExportController::class, 'exportDashboardExcel'])->name('admin.export.dashboard.excel');
        
        // AI Analysis Routes
        Route::get('/analysis', [\App\Http\Controllers\AdminAnalysisController::class, 'index'])->name('admin.analysis.index');
        Route::post('/analysis', [\App\Http\Controllers\AdminAnalysisController::class, 'analyze'])->name('admin.analysis.analyze');

        // AI Blog Routes
        Route::post('/ai/generate-post', [\App\Http\Controllers\AdminAIController::class, 'generatePost'])->name('admin.ai.generate-post');
        Route::post('/ai/refine-field', [\App\Http\Controllers\AdminAIController::class, 'refineField'])->name('admin.ai.refine-field');
        Route::post('/ai/generate-image', [\App\Http\Controllers\AdminAIController::class, 'generateImage'])->name('admin.ai.generate-image');

        // Blog Management Routes
        Route::get('/blog', [\App\Http\Controllers\AdminBlogController::class, 'index'])->name('admin.blog.index');
        Route::get('/blog/create', [\App\Http\Controllers\AdminBlogController::class, 'create'])->name('admin.blog.create');
        Route::post('/blog', [\App\Http\Controllers\AdminBlogController::class, 'store'])->name('admin.blog.store');
        Route::post('/blog/bulk-delete', [\App\Http\Controllers\AdminBlogController::class, 'bulkDelete'])->name('admin.blog.bulk-delete');
        Route::post('/blog/{id}/toggle-featured', [\App\Http\Controllers\AdminBlogController::class, 'toggleFeatured'])->name('admin.blog.toggle-featured');
        Route::post('/blog/{id}/toggle-publish', [\App\Http\Controllers\AdminBlogController::class, 'togglePublish'])->name('admin.blog.toggle-publish');
        Route::get('/blog/{id}/edit', [\App\Http\Controllers\AdminBlogController::class, 'edit'])->name('admin.blog.edit');
        Route::post('/blog/{id}', [\App\Http\Controllers\AdminBlogController::class, 'update'])->name('admin.blog.update');
        Route::delete('/blog/{id}', [\App\Http\Controllers\AdminBlogController::class, 'destroy'])->name('admin.blog.destroy');

        // Blog Reminder Routes
        Route::get('/blog-reminder', [\App\Http\Controllers\AdminBlogReminderController::class, 'index'])->name('admin.blog-reminder.index');
        Route::post('/blog-reminder', [\App\Http\Controllers\AdminBlogReminderController::class, 'update'])->name('admin.blog-reminder.update');
        Route::post('/blog-reminder/send', [\App\Http\Controllers\AdminBlogReminderController::class, 'send'])->name('admin.blog-reminder.send');

        // Campaign Routes
        Route::get('/campaigns', [\App\Http\Controllers\AdminCampaignController::class, 'index'])->name('admin.campaigns.index');
        Route::get('/campaigns/create', [\App\Http\Controllers\AdminCampaignController::class, 'create'])->name('admin.campaigns.create');
        Route::post('/campaigns', [\App\Http\Controllers\AdminCampaignController::class, 'store'])->name('admin.campaigns.store');
        Route::get('/campaigns/{campaign}/edit', [\App\Http\Controllers\AdminCampaignController::class, 'edit'])->name('admin.campaigns.edit');
        Route::post('/campaigns/{campaign}', [\App\Http\Controllers\AdminCampaignController::class, 'update'])->name('admin.campaigns.update');
        Route::delete('/campaigns/{campaign}', [\App\Http\Controllers\AdminCampaignController::class, 'destroy'])->name('admin.campaigns.destroy');
        Route::post('/campaigns/{campaign}/send', [\App\Http\Controllers\AdminCampaignController::class, 'send'])->name('admin.campaigns.send');
        Route::post('/campaigns/{campaign}/test', [\App\Http\Controllers\AdminCampaignController::class, 'sendTest'])->name('admin.campaigns.test');
        Route::post('/campaigns/{campaign}/duplicate', [\App\Http\Controllers\AdminCampaignController::class, 'duplicate'])->name('admin.campaigns.duplicate');
        Route::post('/campaigns/{campaign}/reset', [\App\Http\Controllers\AdminCampaignController::class, 'reset'])->name('admin.campaigns.reset');

        Route::get('/newsletter', [\App\Http\Controllers\AdminNewsletterController::class, 'index'])->name('admin.newsletter.index');
        Route::post('/newsletter/{id}/toggle', [\App\Http\Controllers\AdminNewsletterController::class, 'toggle'])->name('admin.newsletter.toggle');
        Route::delete('/newsletter/{id}', [\App\Http\Controllers\AdminNewsletterController::class, 'destroy'])->name('admin.newsletter.destroy');

        Route::post('/ai/generate-campaign', [\App\Http\Controllers\AdminAIController::class, 'generateCampaign'])->name('admin.ai.generate-campaign');

        // Job Management Routes
        Route::get('/jobs', [\App\Http\Controllers\AdminJobController::class, 'index'])->name('admin.jobs.index');
        Route::get('/jobs/create', [\App\Http\Controllers\AdminJobController::class, 'create'])->name('admin.jobs.create');
        Route::post('/jobs', [\App\Http\Controllers\AdminJobController::class, 'store'])->name('admin.jobs.store');
        Route::get('/jobs/{id}/edit', [\App\Http\Controllers\AdminJobController::class, 'edit'])->name('admin.jobs.edit');
        Route::post('/jobs/{id}', [\App\Http\Controllers\AdminJobController::class, 'update'])->name('admin.jobs.update');
        Route::delete('/jobs/{id}', [\App\Http\Controllers\AdminJobController::class, 'destroy'])->name('admin.jobs.destroy');
        Route::post('/jobs/{id}/toggle-status', [\App\Http\Controllers\AdminJobController::class, 'toggleStatus'])->name('admin.jobs.toggle-status');
        Route::post('/jobs/{id}/duplicate', [\App\Http\Controllers\AdminJobController::class, 'duplicate'])->name('admin.jobs.duplicate');
        Route::get('/jobs/settings', [\App\Http\Controllers\AdminJobController::class, 'settings'])->name('admin.jobs.settings');
        Route::get('/jobs/api-test', function() { return \Inertia\Inertia::render('Admin/Jobs/ApiTest'); })->name('admin.jobs.api-test');
        Route::post('/jobs/settings', [\App\Http\Controllers\AdminJobController::class, 'updateSettings'])->name('admin.jobs.settings.update');
        Route::post('/jobs/test-api', [\App\Http\Controllers\AdminJobController::class, 'testApi'])->name('admin.jobs.test-api');
        Route::post('/jobs/sync-now', [\App\Http\Controllers\AdminJobController::class, 'syncNow'])->name('admin.jobs.sync-now');

        // Contact Messages Routes
        Route::get('/contact', [\App\Http\Controllers\AdminContactController::class, 'index'])->name('admin.contact.index');
        Route::get('/contact/{message}', [\App\Http\Controllers\AdminContactController::class, 'show'])->name('admin.contact.show');
        Route::post('/contact/{message}/read', [\App\Http\Controllers\AdminContactController::class, 'markAsRead'])->name('admin.contact.read');
        Route::post('/contact/{message}/unread', [\App\Http\Controllers\AdminContactController::class, 'markAsUnread'])->name('admin.contact.unread');
        Route::delete('/contact/{message}', [\App\Http\Controllers\AdminContactController::class, 'destroy'])->name('admin.contact.destroy');
        Route::post('/contact/bulk-delete', [\App\Http\Controllers\AdminContactController::class, 'bulkDelete'])->name('admin.contact.bulk-delete');

        // FAQ Routes
        Route::get('/faq', [\App\Http\Controllers\AdminFaqController::class, 'index'])->name('admin.faq.index');
        Route::post('/faq', [\App\Http\Controllers\AdminFaqController::class, 'store'])->name('admin.faq.store');
        Route::put('/faq/{id}', [\App\Http\Controllers\AdminFaqController::class, 'update'])->name('admin.faq.update');
        Route::delete('/faq/{id}', [\App\Http\Controllers\AdminFaqController::class, 'destroy'])->name('admin.faq.destroy');
        Route::post('/faq/{id}/toggle-active', [\App\Http\Controllers\AdminFaqController::class, 'toggleActive'])->name('admin.faq.toggle-active');
        Route::post('/faq/reorder', [\App\Http\Controllers\AdminFaqController::class, 'reorder'])->name('admin.faq.reorder');

        // Promo Cards Routes
        Route::get('/promo-cards', [\App\Http\Controllers\AdminPromoCardController::class, 'index'])->name('admin.promo-cards.index');
        Route::post('/promo-cards', [\App\Http\Controllers\AdminPromoCardController::class, 'store'])->name('admin.promo-cards.store');
        Route::put('/promo-cards/{promoCard}', [\App\Http\Controllers\AdminPromoCardController::class, 'update'])->name('admin.promo-cards.update');
        Route::delete('/promo-cards/{promoCard}', [\App\Http\Controllers\AdminPromoCardController::class, 'destroy'])->name('admin.promo-cards.destroy');
        Route::post('/promo-cards/{promoCard}/toggle-active', [\App\Http\Controllers\AdminPromoCardController::class, 'toggleActive'])->name('admin.promo-cards.toggle-active');

        // Email Management Routes - All in One Dashboard
        Route::get('/email', [\App\Http\Controllers\AdminEmailController::class, 'index'])->name('admin.email.index');
        
        Route::get('/email/recipients', [\App\Http\Controllers\AdminEmailController::class, 'recipients'])->name('admin.email.recipients');
        Route::post('/email/recipients', [\App\Http\Controllers\AdminEmailController::class, 'storeRecipient'])->name('admin.email.recipients.store');
        Route::post('/email/recipients/{id}', [\App\Http\Controllers\AdminEmailController::class, 'updateRecipient'])->name('admin.email.recipients.update');
        Route::delete('/email/recipients/{id}', [\App\Http\Controllers\AdminEmailController::class, 'deleteRecipient'])->name('admin.email.recipients.delete');
        Route::post('/email/recipients/bulk-import', [\App\Http\Controllers\AdminEmailController::class, 'bulkImportRecipients'])->name('admin.email.recipients.bulk-import');
        
        Route::get('/email/templates', [\App\Http\Controllers\AdminEmailController::class, 'templates'])->name('admin.email.templates');
        Route::post('/email/templates', [\App\Http\Controllers\AdminEmailController::class, 'storeTemplate'])->name('admin.email.templates.store');
        Route::post('/email/templates/{id}', [\App\Http\Controllers\AdminEmailController::class, 'updateTemplate'])->name('admin.email.templates.update');
        Route::delete('/email/templates/{id}', [\App\Http\Controllers\AdminEmailController::class, 'deleteTemplate'])->name('admin.email.templates.delete');
        
        Route::get('/email/campaigns', [\App\Http\Controllers\AdminEmailController::class, 'campaigns'])->name('admin.email.campaigns');
        Route::get('/email/campaigns/create', [\App\Http\Controllers\AdminEmailController::class, 'createCampaign'])->name('admin.email.campaigns.create');
        Route::post('/email/campaigns', [\App\Http\Controllers\AdminEmailController::class, 'storeCampaign'])->name('admin.email.campaigns.store');
        Route::get('/email/campaigns/{id}/edit', [\App\Http\Controllers\AdminEmailController::class, 'editCampaign'])->name('admin.email.campaigns.edit');
        Route::post('/email/campaigns/{id}', [\App\Http\Controllers\AdminEmailController::class, 'updateCampaign'])->name('admin.email.campaigns.update');
        Route::delete('/email/campaigns/{id}', [\App\Http\Controllers\AdminEmailController::class, 'deleteCampaign'])->name('admin.email.campaigns.delete');
        Route::post('/email/campaigns/{id}/send', [\App\Http\Controllers\AdminEmailController::class, 'sendCampaign'])->name('admin.email.campaigns.send');
        Route::post('/email/campaigns/{id}/cancel', [\App\Http\Controllers\AdminEmailController::class, 'cancelCampaign'])->name('admin.email.campaigns.cancel');
        Route::post('/email/campaigns/{id}/test', [\App\Http\Controllers\AdminEmailController::class, 'sendTestEmail'])->name('admin.email.campaigns.test');
        Route::post('/email/campaigns/{id}/duplicate', [\App\Http\Controllers\AdminEmailController::class, 'duplicateCampaign'])->name('admin.email.campaigns.duplicate');
        
        Route::get('/email/logs', [\App\Http\Controllers\AdminEmailController::class, 'logs'])->name('admin.email.logs');
        Route::get('/email/dashboard', [\App\Http\Controllers\AdminEmailController::class, 'dashboard'])->name('admin.email.dashboard');
        Route::get('/email/campaigns/{id}/analytics', [\App\Http\Controllers\AdminEmailController::class, 'campaignAnalytics'])->name('admin.email.campaigns.analytics');
        Route::post('/email/clean-bounced', [\App\Http\Controllers\AdminEmailController::class, 'cleanBounced'])->name('admin.email.clean-bounced');
        
        // Email Groups
        Route::post('/email/groups', [\App\Http\Controllers\AdminEmailController::class, 'storeGroup'])->name('admin.email.groups.store');
        Route::post('/email/groups/{id}', [\App\Http\Controllers\AdminEmailController::class, 'updateGroup'])->name('admin.email.groups.update');
        Route::delete('/email/groups/{id}', [\App\Http\Controllers\AdminEmailController::class, 'deleteGroup'])->name('admin.email.groups.delete');
        Route::post('/email/groups/{id}/recipients', [\App\Http\Controllers\AdminEmailController::class, 'addRecipientsToGroup'])->name('admin.email.groups.add-recipients');
        Route::delete('/email/groups/{groupId}/recipients/{recipientId}', [\App\Http\Controllers\AdminEmailController::class, 'removeRecipientFromGroup'])->name('admin.email.groups.remove-recipient');
        Route::post('/email/groups/{id}/send', [\App\Http\Controllers\AdminEmailController::class, 'sendToGroup'])->name('admin.email.groups.send');

        // WhatsApp Management Routes
        Route::get('/whatsapp/contacts', [\App\Http\Controllers\AdminWhatsAppController::class, 'contacts'])->name('admin.whatsapp.contacts');
        Route::post('/whatsapp/contacts', [\App\Http\Controllers\AdminWhatsAppController::class, 'storeContact'])->name('admin.whatsapp.contacts.store');
        Route::delete('/whatsapp/contacts/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'deleteContact'])->name('admin.whatsapp.contacts.delete');
        Route::post('/whatsapp/contacts/bulk-import', [\App\Http\Controllers\AdminWhatsAppController::class, 'bulkImportContacts'])->name('admin.whatsapp.contacts.bulk-import');
        Route::post('/whatsapp/contacts/sync-api', [\App\Http\Controllers\AdminWhatsAppController::class, 'syncFromApi'])->name('admin.whatsapp.contacts.sync-api');
        
        Route::get('/whatsapp/templates', [\App\Http\Controllers\AdminWhatsAppController::class, 'templates'])->name('admin.whatsapp.templates');
        Route::post('/whatsapp/templates', [\App\Http\Controllers\AdminWhatsAppController::class, 'storeTemplate'])->name('admin.whatsapp.templates.store');
        Route::get('/whatsapp/templates/{id}/edit', [\App\Http\Controllers\AdminWhatsAppController::class, 'editTemplate'])->name('admin.whatsapp.templates.edit');
        Route::post('/whatsapp/templates/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'updateTemplate'])->name('admin.whatsapp.templates.update');
        Route::delete('/whatsapp/templates/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'deleteTemplate'])->name('admin.whatsapp.templates.delete');
        
        Route::get('/whatsapp/campaigns', [\App\Http\Controllers\AdminWhatsAppController::class, 'campaigns'])->name('admin.whatsapp.campaigns');
        Route::get('/whatsapp/campaigns/create', [\App\Http\Controllers\AdminWhatsAppController::class, 'createCampaign'])->name('admin.whatsapp.campaigns.create');
        Route::post('/whatsapp/campaigns', [\App\Http\Controllers\AdminWhatsAppController::class, 'storeCampaign'])->name('admin.whatsapp.campaigns.store');
        Route::post('/whatsapp/campaigns/{id}/send', [\App\Http\Controllers\AdminWhatsAppController::class, 'sendCampaign'])->name('admin.whatsapp.campaigns.send');
        Route::delete('/whatsapp/campaigns/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'deleteCampaign'])->name('admin.whatsapp.campaigns.delete');
        
        Route::get('/whatsapp/logs', [\App\Http\Controllers\AdminWhatsAppController::class, 'logs'])->name('admin.whatsapp.logs');
        
        // WhatsApp Campaigns
        Route::get('/whatsapp/campaigns/create', [\App\Http\Controllers\AdminWhatsAppController::class, 'createCampaign'])->name('admin.whatsapp.campaigns.create');
        Route::post('/whatsapp/campaigns', [\App\Http\Controllers\AdminWhatsAppController::class, 'storeCampaign'])->name('admin.whatsapp.campaigns.store');
        Route::get('/whatsapp/campaigns/{id}/edit', [\App\Http\Controllers\AdminWhatsAppController::class, 'editCampaign'])->name('admin.whatsapp.campaigns.edit');
        Route::post('/whatsapp/campaigns/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'updateCampaign'])->name('admin.whatsapp.campaigns.update');
        Route::delete('/whatsapp/campaigns/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'deleteCampaign'])->name('admin.whatsapp.campaigns.delete');
        Route::post('/whatsapp/campaigns/{id}/send', [\App\Http\Controllers\AdminWhatsAppController::class, 'sendCampaign'])->name('admin.whatsapp.campaigns.send');
        Route::post('/whatsapp/campaigns/{id}/cancel', [\App\Http\Controllers\AdminWhatsAppController::class, 'cancelCampaign'])->name('admin.whatsapp.campaigns.cancel');
        
        // WhatsApp Groups
        Route::post('/whatsapp/groups', [\App\Http\Controllers\AdminWhatsAppController::class, 'storeGroup'])->name('admin.whatsapp.groups.store');
        Route::post('/whatsapp/groups/auto-create', [\App\Http\Controllers\AdminWhatsAppController::class, 'autoCreateGroup'])->name('admin.whatsapp.groups.auto-create');
        Route::post('/whatsapp/groups/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'updateGroup'])->name('admin.whatsapp.groups.update');
        Route::delete('/whatsapp/groups/{id}', [\App\Http\Controllers\AdminWhatsAppController::class, 'deleteGroup'])->name('admin.whatsapp.groups.delete');
        Route::post('/whatsapp/groups/{id}/contacts', [\App\Http\Controllers\AdminWhatsAppController::class, 'addContactsToGroup'])->name('admin.whatsapp.groups.add-contacts');
        Route::delete('/whatsapp/groups/{groupId}/contacts/{contactId}', [\App\Http\Controllers\AdminWhatsAppController::class, 'removeContactFromGroup'])->name('admin.whatsapp.groups.remove-contact');
    });
});

// Public email tracking routes (outside admin middleware)
Route::get('/email/track/{campaign}/{recipient}', [\App\Http\Controllers\AdminEmailController::class, 'trackOpen'])->name('email.track');
Route::get('/email/click/{campaign}/{recipient}', [\App\Http\Controllers\AdminEmailController::class, 'trackClick'])->name('email.click');
Route::get('/email/unsubscribe/{token}', [\App\Http\Controllers\AdminEmailController::class, 'unsubscribeConfirm'])->name('email.unsubscribe');
Route::post('/email/unsubscribe/{token}', [\App\Http\Controllers\AdminEmailController::class, 'unsubscribe'])->name('email.unsubscribe.confirm');

// Public WhatsApp routes (outside admin middleware)
Route::post('/whatsapp/webhook', [\App\Http\Controllers\AdminWhatsAppController::class, 'webhook'])->name('whatsapp.webhook');
Route::get('/whatsapp/opt-out/{token}', [\App\Http\Controllers\AdminWhatsAppController::class, 'optOutConfirm'])->name('whatsapp.opt-out');
Route::post('/whatsapp/opt-out/{token}', [\App\Http\Controllers\AdminWhatsAppController::class, 'optOut'])->name('whatsapp.opt-out.confirm');

// Public Contact Form
Route::post('/contact/submit', [\App\Http\Controllers\ContactController::class, 'submit'])->middleware('throttle:contact')->name('contact.submit');

require __DIR__.'/auth.php';
