<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\JobController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\AdminController;

Route::get('/', [JobController::class, 'home'])->name('home');

Route::get('/ilanlar', [JobController::class, 'index'])->name('jobs.index');
Route::get('/ilanlar/{job}', [JobController::class, 'show'])->name('jobs.show');
Route::get('/hakkimizda', function () { return Inertia::render('AboutUs'); });
Route::get('/sss', function () { return Inertia::render('FAQ'); });
Route::get('/iletisim', function () { return Inertia::render('Contact'); });
Route::get('/kullanim-kosullari', [JobController::class, 'legalPage'])->defaults('slug', 'legal-terms')->name('terms');
Route::get('/gizlilik-politikasi', [JobController::class, 'legalPage'])->defaults('slug', 'privacy-policy')->name('privacy');
Route::get('/kvkk', [JobController::class, 'legalPage'])->defaults('slug', 'kvkk')->name('kvkk');
Route::get('/aydinlatma-metni', [JobController::class, 'legalPage'])->defaults('slug', 'aydinlatma-metni')->name('aydinlatma');
Route::get('/cerez-politikasi', [JobController::class, 'legalPage'])->defaults('slug', 'cookie-policy')->name('cookies');
Route::get('/firma/{id}', function () { return Inertia::render('CompanyProfile'); });
Route::get('/404-test', function () { return Inertia::render('Errors/404'); });
Route::get('/bakim', function () { return Inertia::render('Errors/UnderConstruction'); });

Route::post('/newsletter/subscribe', [\App\Http\Controllers\NewsletterController::class, 'subscribe'])->name('newsletter.subscribe');
Route::get('/newsletter/unsubscribe/{token}', [\App\Http\Controllers\NewsletterController::class, 'unsubscribeConfirm'])->name('newsletter.unsubscribe');
Route::post('/newsletter/unsubscribe/{token}', [\App\Http\Controllers\NewsletterController::class, 'unsubscribe'])->name('newsletter.unsubscribe.confirm');

Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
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
    Route::get('/login', [AdminController::class, 'login'])->name('admin.login');
    Route::post('/login', [AdminController::class, 'authenticate'])->name('admin.authenticate');
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::post('/logout', [AdminController::class, 'logout'])->name('admin.logout');
    Route::get('/hero', [AdminController::class, 'editHero'])->name('admin.hero.edit');
    Route::post('/hero', [AdminController::class, 'updateHero'])->name('admin.hero.update');
    
    // Site Settings Routes
    Route::get('/settings', [\App\Http\Controllers\AdminSettingsController::class, 'index'])->name('admin.settings.index');
    Route::post('/settings', [\App\Http\Controllers\AdminSettingsController::class, 'update'])->name('admin.settings.update');
    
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
    Route::get('/blog/{id}/edit', [\App\Http\Controllers\AdminBlogController::class, 'edit'])->name('admin.blog.edit');
    Route::post('/blog/{id}', [\App\Http\Controllers\AdminBlogController::class, 'update'])->name('admin.blog.update');
    Route::delete('/blog/{id}', [\App\Http\Controllers\AdminBlogController::class, 'destroy'])->name('admin.blog.destroy');

    // Blog Reminder Routes
    Route::get('/blog-reminder', [\App\Http\Controllers\AdminBlogReminderController::class, 'index'])->name('admin.blog-reminder.index');
    Route::post('/blog-reminder', [\App\Http\Controllers\AdminBlogReminderController::class, 'update'])->name('admin.blog-reminder.update');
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
});

require __DIR__.'/auth.php';
