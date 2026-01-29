<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('newsletter_subscribers', function (Blueprint $table) {
            $table->string('unsubscribe_token')->nullable()->unique()->after('email');
        });
        
        // Populate existing records with a token
        \App\Models\NewsletterSubscriber::all()->each(function ($subscriber) {
            $subscriber->update(['unsubscribe_token' => \Illuminate\Support\Str::random(64)]);
        });
    }

    public function down(): void
    {
        Schema::table('newsletter_subscribers', function (Blueprint $table) {
            $table->dropColumn('unsubscribe_token');
        });
    }
};
