<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('analytics_events', function (Blueprint $table) {
            $table->index('event_type');
            $table->index('created_at');
            $table->index('page_path');
            $table->index('session_id');
            $table->index(['event_type', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::table('analytics_events', function (Blueprint $table) {
            $table->dropIndex(['event_type']);
            $table->dropIndex(['created_at']);
            $table->dropIndex(['page_path']);
            $table->dropIndex(['session_id']);
            $table->dropIndex(['event_type', 'created_at']);
        });
    }
};
