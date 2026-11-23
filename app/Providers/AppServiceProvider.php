<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Üretim ortamında ve SSL varken her zaman HTTPS'i zorunlu tutuyoruz
        if($this->app->environment('production') || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') || (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') || (isset($_SERVER['HTTP_HOST']) && str_contains($_SERVER['HTTP_HOST'], 'saatlikis.tr'))) {
            URL::forceScheme('https');
            
            if (isset($_SERVER['HTTP_HOST'])) {
                URL::forceRootUrl('https://' . $_SERVER['HTTP_HOST']);
            }
        }

        Vite::prefetch(concurrency: 3);

        \App\Models\BlogPost::observe(\App\Observers\BlogPostObserver::class);

        // Rate Limiting
        RateLimiter::for('api', function (Request $request) {
            return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('contact', function (Request $request) {
            return Limit::perMinute(3)->by($request->ip())->response(function () {
                return back()->withErrors(['throttle' => 'Çok fazla istek gönderdiniz. Lütfen biraz bekleyin.']);
            });
        });

        RateLimiter::for('newsletter', function (Request $request) {
            return Limit::perMinute(3)->by($request->ip());
        });

        RateLimiter::for('auth', function (Request $request) {
            return Limit::perMinute(5)->by($request->ip());
        });

        RateLimiter::for('track', function (Request $request) {
            return Limit::perMinute(120)->by($request->ip());
        });
    }
}
