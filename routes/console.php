<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Job sync scheduler
Schedule::job(new \App\Jobs\SyncJobsFromApi())
    ->everyFiveMinutes()
    ->when(function () {
        try {
            $settings = \App\Models\Setting::where('key', 'job_data_source')->first();
            if (!$settings) return false;
            
            $config = $settings->value;
            return $config['data_source'] === 'api' && 
                   ($config['auto_sync'] ?? false) && 
                   !empty($config['api_endpoint']);
        } catch (\Exception $e) {
            return false;
        }
    })
    ->withoutOverlapping();
