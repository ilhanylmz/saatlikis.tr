<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('whatsapp_groups', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('color', 7)->default('#3b82f6');
            $table->text('description')->nullable();
            $table->integer('contacts_count')->default(0);
            $table->timestamps();
        });

        Schema::create('whatsapp_group_contact', function (Blueprint $table) {
            $table->id();
            $table->foreignId('group_id')->constrained('whatsapp_groups')->onDelete('cascade');
            $table->foreignId('contact_id')->constrained('whatsapp_contacts')->onDelete('cascade');
            $table->timestamps();

            $table->unique(['group_id', 'contact_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('whatsapp_group_contact');
        Schema::dropIfExists('whatsapp_groups');
    }
};
