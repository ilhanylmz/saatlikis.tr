<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('whatsapp_contacts', function (Blueprint $table) {
            $table->unsignedBigInteger('external_id')->nullable()->unique()->after('id');
            $table->string('company_name')->nullable()->after('name');
            $table->string('city')->nullable()->after('company_name');
            $table->string('district')->nullable()->after('city');
            $table->string('email')->nullable()->after('district');
            $table->string('source')->default('manual')->after('notes'); // manual | api
            $table->timestamp('synced_at')->nullable()->after('source');
        });
    }

    public function down(): void
    {
        Schema::table('whatsapp_contacts', function (Blueprint $table) {
            $table->dropColumn(['external_id', 'company_name', 'city', 'district', 'email', 'source', 'synced_at']);
        });
    }
};
