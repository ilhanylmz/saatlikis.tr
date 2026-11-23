<?php

namespace App\Console\Commands;

use App\Services\JobService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class WarmJobsCache extends Command
{
    protected $signature = 'jobs:warm-cache';
    protected $description = 'Warm up the jobs API cache';

    /**
     * Önbelleği sitenin kullandığı yolla dolduruyor.
     *
     * Önceden burada ayrı bir istek atılıp yalnızca ilk sayfa (20 ilan)
     * `jobs_api_data` anahtarına yazılıyordu; JobService aynı anahtarı tüm
     * sayfalar için kullandığından komut çalıştıktan sonra site bir süre
     * yalnızca 20 ilan gösteriyordu.
     */
    public function handle(JobService $jobService)
    {
        $this->info('Warming up jobs cache...');

        try {
            Cache::forget('jobs_api_data');

            $data = $jobService->getJobsData();
            $count = count($data['data'] ?? []);

            if ($count === 0) {
                $this->error('No jobs fetched; see logs for API errors.');
                return 1;
            }

            $this->info("✓ Cache warmed successfully with {$count} jobs");
            Log::info('Jobs cache warmed', ['count' => $count]);

            return 0;
        } catch (\Exception $e) {
            $this->error('Error: ' . $e->getMessage());
            Log::error('Cache warm failed', ['error' => $e->getMessage()]);
            return 1;
        }
    }
}
