<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('job_listings', function (Blueprint $table) {
            // Check if columns don't exist before adding
            if (!Schema::hasColumn('job_listings', 'status')) {
                $table->string('status')->default('active')->after('is_urgent');
            }
            if (!Schema::hasColumn('job_listings', 'type')) {
                $table->string('type')->nullable()->after('work_type');
            }
            if (!Schema::hasColumn('job_listings', 'location')) {
                $table->string('location')->nullable()->after('location_district');
            }
            if (!Schema::hasColumn('job_listings', 'salary_min')) {
                $table->decimal('salary_min', 10, 2)->nullable()->after('hourly_wage');
            }
            if (!Schema::hasColumn('job_listings', 'salary_max')) {
                $table->decimal('salary_max', 10, 2)->nullable()->after('salary_min');
            }
            if (!Schema::hasColumn('job_listings', 'requirements')) {
                $table->text('requirements')->nullable()->after('description');
            }
            if (!Schema::hasColumn('job_listings', 'is_featured')) {
                $table->boolean('is_featured')->default(false)->after('is_urgent');
            }
            if (!Schema::hasColumn('job_listings', 'expires_at')) {
                $table->timestamp('expires_at')->nullable()->after('deadline');
            }
        });
    }

    public function down()
    {
        Schema::table('job_listings', function (Blueprint $table) {
            $table->dropIndex(['status']);
            $table->dropIndex(['type']);
            $table->dropIndex(['external_id']);
            $table->dropIndex(['is_featured']);
            $table->dropIndex(['expires_at']);
            
            $table->dropColumn([
                'status',
                'type',
                'location',
                'salary_min',
                'salary_max',
                'requirements',
                'is_featured',
                'expires_at',
                'external_id'
            ]);
        });
    }
};