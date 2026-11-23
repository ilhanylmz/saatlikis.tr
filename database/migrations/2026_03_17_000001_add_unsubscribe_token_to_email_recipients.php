<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('email_recipients', function (Blueprint $table) {
            $table->string('unsubscribe_token', 64)->nullable()->after('email');
            $table->index('unsubscribe_token');
        });
        
        // Generate tokens for existing recipients
        \DB::table('email_recipients')->whereNull('unsubscribe_token')->update([
            'unsubscribe_token' => \DB::raw('MD5(CONCAT(email, NOW(), RAND()))')
        ]);
    }

    public function down(): void
    {
        Schema::table('email_recipients', function (Blueprint $table) {
            $table->dropColumn('unsubscribe_token');
        });
    }
};
