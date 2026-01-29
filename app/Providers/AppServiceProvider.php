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
        if($this->app->environment('production') || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') || (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') || (isset($_SERVER['HTTP_HOST']) && str_contains($_SERVER['HTTP_HOST'], 'heyorbis.com'))) {
            URL::forceScheme('https');
            
            // Eğer özel port (8443 gibi) kullanılıyorsa, imzalı URL'lerin doğrulanabilmesi için 
            // root URL'i gelen isteğe göre zorunlu kılıyoruz.
            if (isset($_SERVER['HTTP_HOST'])) {
                URL::forceRootUrl('https://' . $_SERVER['HTTP_HOST']);
            }
        }
        Vite::prefetch(concurrency: 3);

        \App\Models\BlogPost::observe(\App\Observers\BlogPostObserver::class);
    }
}
