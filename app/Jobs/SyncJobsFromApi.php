<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use App\Models\JobListing;
use App\Models\Company;
use App\Models\Setting;

class SyncJobsFromApi implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $tries = 3;
    public $backoff = [60, 300];

    public function __construct()
    {
        //
    }

    public function handle()
    {
        try {
            // Get API settings
            try {
                $settings = Setting::where('key', 'job_data_source')->first();
            } catch (\Exception $e) {
                Log::warning('Job sync failed: Settings table not found');
                return;
            }
            
            if (!$settings) {
                Log::warning('Job sync failed: No API settings found');
                return;
            }

            $config = $settings->value;
            
            if ($config['data_source'] !== 'api' || empty($config['api_endpoint'])) {
                Log::info('Job sync skipped: Not configured for API sync');
                return;
            }

            // Make API request
            $headers = ['Accept' => 'application/json'];
            
            // API key varsa ekle
            if (!empty($config['api_key'])) {
                $headers['Authorization'] = 'Bearer ' . $config['api_key'];
            }
            
            $response = Http::timeout(30)
                ->withHeaders($headers)
                ->get($config['api_endpoint']);

            if (!$response->successful()) {
                Log::error('Job sync failed: API request failed', [
                    'status' => $response->status(),
                    'body' => $response->body()
                ]);
                return;
            }

            $jobs = $response->json();
            
            if (!is_array($jobs)) {
                Log::error('Job sync failed: Invalid API response format');
                return;
            }

            $syncedCount = 0;
            $errorCount = 0;

            foreach ($jobs as $jobData) {
                try {
                    $this->syncJob($jobData);
                    $syncedCount++;
                } catch (\Exception $e) {
                    $errorCount++;
                    Log::error('Failed to sync individual job', [
                        'job_data' => $jobData,
                        'error' => $e->getMessage()
                    ]);
                }
            }

            Log::info('Job sync completed', [
                'synced' => $syncedCount,
                'errors' => $errorCount,
                'total' => count($jobs)
            ]);

        } catch (\Exception $e) {
            Log::error('Job sync failed with exception', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
        }
    }

    private function syncJob(array $jobData)
    {
        // Validate required fields
        if (empty($jobData['title']) || empty($jobData['description'])) {
            throw new \Exception('Missing required job fields');
        }

        // Handle company
        $company = null;
        if (!empty($jobData['company'])) {
            $company = Company::firstOrCreate(
                ['name' => $jobData['company']['name'] ?? $jobData['company']],
                [
                    'description' => $jobData['company']['description'] ?? '',
                    'website' => $jobData['company']['website'] ?? '',
                    'logo' => $jobData['company']['logo'] ?? '',
                ]
            );
        }

        // Create or update job
        $jobAttributes = [
            'title' => $jobData['title'],
            'description' => $jobData['description'],
            'company_id' => $company?->id,
            'location' => $jobData['location'] ?? '',
            'type' => $this->mapJobType($jobData['type'] ?? 'full-time'),
            'salary_min' => $jobData['salary_min'] ?? null,
            'salary_max' => $jobData['salary_max'] ?? null,
            'requirements' => $jobData['requirements'] ?? '',
            'benefits' => $jobData['benefits'] ?? '',
            'status' => $this->mapJobStatus($jobData['status'] ?? 'active'),
            'expires_at' => !empty($jobData['expires_at']) ? \Carbon\Carbon::parse($jobData['expires_at']) : null,
            'is_featured' => $jobData['is_featured'] ?? false,
            'is_urgent' => $jobData['is_urgent'] ?? false,
            'external_id' => $jobData['id'] ?? null,
        ];

        // Use external_id to prevent duplicates
        if (!empty($jobData['id'])) {
            JobListing::updateOrCreate(
                ['external_id' => $jobData['id']],
                $jobAttributes
            );
        } else {
            // If no external ID, create new job
            JobListing::create($jobAttributes);
        }
    }

    private function mapJobType($type)
    {
        $typeMap = [
            'full-time' => 'full-time',
            'part-time' => 'part-time',
            'contract' => 'contract',
            'internship' => 'internship',
            'remote' => 'remote',
            'freelance' => 'contract',
            'temporary' => 'contract',
        ];

        return $typeMap[strtolower($type)] ?? 'full-time';
    }

    private function mapJobStatus($status)
    {
        $statusMap = [
            'active' => 'active',
            'inactive' => 'inactive',
            'pending' => 'pending',
            'published' => 'active',
            'draft' => 'inactive',
            'closed' => 'inactive',
        ];

        return $statusMap[strtolower($status)] ?? 'active';
    }

    public function failed(\Throwable $exception): void
    {
        Log::critical('SyncJobsFromApi permanently failed after retries', [
            'error' => $exception->getMessage(),
        ]);
    }
}