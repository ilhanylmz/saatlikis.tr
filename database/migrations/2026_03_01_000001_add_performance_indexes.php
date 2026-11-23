<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Her index'i ayrı try-catch ile — zaten varsa atla
        try {
            Schema::table('blog_posts', function (Blueprint $table) {
                $table->index(['is_published', 'published_at']);
            });
        } catch (\Illuminate\Database\QueryException $e) {}

        try {
            Schema::table('newsletter_subscribers', function (Blueprint $table) {
                $table->unique('email');
            });
        } catch (\Illuminate\Database\QueryException $e) {}

        try {
            if (Schema::hasColumn('job_listings', 'external_id')) {
                Schema::table('job_listings', function (Blueprint $table) {
                    $table->index('external_id');
                });
            }
        } catch (\Illuminate\Database\QueryException $e) {}

        try {
            if (Schema::hasColumn('job_listings', 'status')) {
                Schema::table('job_listings', function (Blueprint $table) {
                    $table->index('status');
                });
            }
        } catch (\Illuminate\Database\QueryException $e) {}

        try {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->index('is_read');
            });
        } catch (\Illuminate\Database\QueryException $e) {}
    }

    public function down(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->dropIndex(['is_published', 'published_at']);
        });

        try {
            Schema::table('newsletter_subscribers', function (Blueprint $table) {
                $table->dropUnique(['email']);
            });
        } catch (\Illuminate\Database\QueryException $e) {}

        Schema::table('job_listings', function (Blueprint $table) {
            if (Schema::hasColumn('job_listings', 'external_id')) {
                try { $table->dropIndex(['external_id']); } catch (\Exception $e) {}
            }
            if (Schema::hasColumn('job_listings', 'status')) {
                try { $table->dropIndex(['status']); } catch (\Exception $e) {}
            }
        });

        Schema::table('contact_messages', function (Blueprint $table) {
            $table->dropIndex(['is_read']);
        });
    }
};
