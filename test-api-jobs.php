<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

echo "🔍 Testing API Jobs Fetch...\n\n";

// Get settings
$settings = \App\Models\Setting::where('key', 'job_data_source')->first();

if (!$settings) {
    echo "❌ No settings found!\n";
    exit(1);
}

echo "✅ Settings found:\n";
echo "   Data Source: " . $settings->value['data_source'] . "\n";
echo "   API Endpoint: " . ($settings->value['api_endpoint'] ?? 'N/A') . "\n";
echo "   API Key: " . (empty($settings->value['api_key']) ? 'Not set' : 'Set') . "\n\n";

if ($settings->value['data_source'] !== 'api') {
    echo "⚠️  Data source is not API, it's: " . $settings->value['data_source'] . "\n";
    exit(0);
}

echo "🌐 Fetching data from API...\n";

try {
    $headers = ['Accept' => 'application/json'];
    
    if (!empty($settings->value['api_key'])) {
        $headers['Authorization'] = 'Bearer ' . $settings->value['api_key'];
    }
    
    $response = \Illuminate\Support\Facades\Http::timeout(30)
        ->withHeaders($headers)
        ->withoutVerifying()
        ->get($settings->value['api_endpoint']);
    
    echo "   Status: " . $response->status() . "\n";
    
    if ($response->successful()) {
        $data = $response->json();
        
        echo "   ✅ API Response successful!\n";
        echo "   Data type: " . gettype($data) . "\n";
        
        if (is_array($data)) {
            if (isset($data['data'])) {
                echo "   Jobs count: " . count($data['data']) . "\n";
    
    if (count($data['data']) === 0) {
        echo "\n⚠️  API returned 0 jobs!\n";
        echo "   This means the API endpoint has no job listings.\n";
        echo "   Please check:\n";
        echo "   1. Is the API endpoint correct?\n";
        echo "   2. Does the API have any jobs?\n";
        echo "   3. Try accessing the API URL in browser: " . $settings->value['api_endpoint'] . "\n";
    }
    
    if (count($data['data']) > 0) {
                    echo "\n📋 First job sample:\n";
                    $firstJob = $data['data'][0];
                    echo "   ID: " . ($firstJob['id'] ?? 'N/A') . "\n";
                    echo "   Title: " . ($firstJob['title'] ?? 'N/A') . "\n";
                    echo "   Company: " . ($firstJob['employer_name'] ?? 'N/A') . "\n";
                    echo "   City: " . ($firstJob['city_name'] ?? 'N/A') . "\n";
                    echo "   Hourly Rate: " . ($firstJob['hourly_rate'] ?? 'N/A') . " TL\n";
                }
            } elseif (isset($data[0])) {
                echo "   Jobs count: " . count($data) . "\n";
                
                if (count($data) > 0) {
                    echo "\n📋 First job sample:\n";
                    $firstJob = $data[0];
                    echo "   ID: " . ($firstJob['id'] ?? 'N/A') . "\n";
                    echo "   Title: " . ($firstJob['title'] ?? 'N/A') . "\n";
                    echo "   Company: " . ($firstJob['employer_name'] ?? 'N/A') . "\n";
                    echo "   City: " . ($firstJob['city_name'] ?? 'N/A') . "\n";
                    echo "   Hourly Rate: " . ($firstJob['hourly_rate'] ?? 'N/A') . " TL\n";
                }
            } else {
                echo "   ⚠️  Unknown array structure\n";
                echo "   Keys: " . implode(', ', array_keys($data)) . "\n";
            }
        } else {
            echo "   ❌ Data is not an array!\n";
        }
        
        echo "\n✅ API is working correctly!\n";
    } else {
        echo "   ❌ API request failed!\n";
        echo "   Response body: " . $response->body() . "\n";
    }
    
} catch (\Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\n✅ Test completed!\n";
