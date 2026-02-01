<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Setting;

class JobSettingsSeeder extends Seeder
{
    public function run()
    {
        Setting::updateOrCreate(
            ['key' => 'job_data_source'],
            [
                'value' => [
                    'data_source' => 'database',
                    'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                    'api_key' => '',
                    'sync_interval' => 60,
                    'auto_sync' => false,
                ],
                'description' => 'İş ilanları veri kaynağı ayarları'
            ]
        );
    }
}