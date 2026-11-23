<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('whatsapp_templates', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->string('template_id')->nullable(); // Meta'dan onaylı şablon ID
            $table->string('language', 10)->default('tr');
            $table->enum('category', ['marketing', 'utility', 'authentication'])->default('marketing');
            $table->enum('header_type', ['none', 'text', 'image', 'video', 'document'])->default('none');
            $table->text('header_content')->nullable();
            $table->text('body'); // Değişkenler: {{1}}, {{2}}
            $table->text('footer')->nullable();
            $table->json('buttons')->nullable(); // Call-to-action, Quick reply
            $table->json('variables')->nullable(); // [name, date, amount]
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index('status');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('whatsapp_templates');
    }
};
