<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo_path')->nullable(); // Local path or URL
            $table->string('banner_path')->nullable(); // Premium banner image
            $table->string('industry')->nullable();
            $table->string('short_name', 10)->nullable(); // e.g. 'TY'
            $table->string('theme_color')->nullable(); // e.g. 'bg-orange-500'
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('companies');
    }
};
