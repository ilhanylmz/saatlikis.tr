<?php

// Simple migration runner for job management setup
require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';

try {
    echo "Setting up job management...\n\n";
    
    // Run migrations
    echo "1. Running migrations...\n";
    $exitCode = 0;
    passthru('php artisan migrate --force', $exitCode);
    
    if ($exitCode !== 0) {
        echo "\n❌ Migration failed!\n";
        exit(1);
    }
    
    echo "\n✅ Migrations completed!\n\n";
    
    // Run seeders
    echo "2. Running job settings seeder...\n";
    passthru('php artisan db:seed --class=JobSettingsSeeder --force', $exitCode);
    
    if ($exitCode !== 0) {
        echo "\n❌ Seeder failed!\n";
        exit(1);
    }
    
    echo "\n✅ Seeder completed!\n\n";
    
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    echo "✅ Job management setup completed successfully!\n";
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    echo "📋 You can now access:\n";
    echo "   • Admin Jobs: /admin/jobs\n";
    echo "   • API Test: /admin/jobs/api-test\n";
    echo "   • Settings: /admin/jobs/settings\n";
    echo "   • Create Job: /admin/jobs/create\n\n";
    echo "🔧 Default settings:\n";
    echo "   • Data Source: Mock Data\n";
    echo "   • API Endpoint: https://panel.saatlikis.tr/api/jobs\n\n";
    echo "💡 Next steps:\n";
    echo "   1. Go to /admin/jobs/api-test to test the API\n";
    echo "   2. Go to /admin/jobs/settings to switch to API data\n";
    echo "   3. Start managing your job listings!\n\n";
    
} catch (Exception $e) {
    echo "\n❌ Error: " . $e->getMessage() . "\n";
    exit(1);
}