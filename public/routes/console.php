<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Cache warming - her 10 dakikada bir
Schedule::command('jobs:warm-cache')
    ->everyTenMinutes()
    ->withoutOverlapping()
    ->runInBackground();

// Otomatik veritabanı backup - her gün gece 03:00
Schedule::call(function () {
    try {
        $filename = 'database_backup_' . date('Y-m-d_H-i-s') . '.sql';
        $path = storage_path('app/backups/' . $filename);

        if (!is_dir(storage_path('app/backups'))) {
            mkdir(storage_path('app/backups'), 0755, true);
        }

        $dbHost = config('database.connections.mysql.host');
        $dbPort = config('database.connections.mysql.port');
        $dbName = config('database.connections.mysql.database');
        $dbUser = config('database.connections.mysql.username');
        $dbPass = config('database.connections.mysql.password');

        $command = sprintf(
            'mysqldump --host=%s --port=%s --user=%s --password=%s %s > %s',
            escapeshellarg($dbHost),
            escapeshellarg($dbPort),
            escapeshellarg($dbUser),
            escapeshellarg($dbPass),
            escapeshellarg($dbName),
            escapeshellarg($path)
        );

        exec($command, $output, $returnCode);

        if ($returnCode === 0 && file_exists($path)) {
            // Zip ile sıkıştır
            $zipPath = $path . '.zip';
            $zip = new \ZipArchive();
            if ($zip->open($zipPath, \ZipArchive::CREATE) === true) {
                $zip->addFile($path, $filename);
                $zip->close();
                unlink($path); // SQL dosyasını sil, zip kalsın
            }

            // 30 günden eski backup'ları temizle
            $backupDir = storage_path('app/backups');
            foreach (glob($backupDir . '/database_backup_*.zip') as $file) {
                if (filemtime($file) < strtotime('-30 days')) {
                    unlink($file);
                }
            }

            \Illuminate\Support\Facades\Log::info('Scheduled backup completed', ['file' => $zipPath]);
        }
    } catch (\Exception $e) {
        \Illuminate\Support\Facades\Log::error('Scheduled backup failed', ['error' => $e->getMessage()]);
    }
})
->daily()
->at('03:00')
->name('database-backup')
->withoutOverlapping();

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
