<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class WarmJobsCache extends Command
{
    protected $signature = 'jobs:warm-cache';
    protected $description = 'Warm up the jobs API cache';

    public function handle()
    {
        $this->info('Warming up jobs cache...');
        
        try {
            $endpoint = 'https://panel.saatlikis.tr/api/jobs';
            
            $this->info("Fetching from: {$endpoint}");
            
            $response = Http::timeout(10)
                ->withHeaders(['Accept' => 'application/json'])
                
                ->get($endpoint);
            
            if ($response->successful()) {
                $data = $response->json();
                
                // Normalize data
                $normalizedData = ['data' => []];
                
                if (is_array($data)) {
                    if (isset($data[0])) {
                        $normalizedData = ['data' => $data];
                    } elseif (isset($data['data']) && is_array($data['data'])) {
                        $normalizedData = $data;
                    } elseif (!empty($data)) {
                        $normalizedData = ['data' => [$data]];
                    }
                }
                
                // Cache for 10 minutes
                Cache::put('jobs_api_data', $normalizedData, 600);
                
                $count = count($normalizedData['data']);
                $this->info("✓ Cache warmed successfully with {$count} jobs");
                
                Log::info('Jobs cache warmed', ['count' => $count]);
                
                return 0;
            }
            
            $this->error('API request failed: ' . $response->status());
            return 1;
            
        } catch (\Exception $e) {
            $this->error('Error: ' . $e->getMessage());
            Log::error('Cache warm failed', ['error' => $e->getMessage()]);
            return 1;
        }
    }
}
