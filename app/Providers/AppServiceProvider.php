<?php

namespace App\Providers;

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
    }
}
