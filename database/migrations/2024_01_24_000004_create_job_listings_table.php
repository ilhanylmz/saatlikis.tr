<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('job_listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('category_icon')->nullable(); // Emoji or Icon
            $table->text('description')->nullable();
            $table->json('benefits')->nullable(); // Detailed benefits list
            $table->date('deadline')->nullable();
            $table->string('location_city');
            $table->string('location_district');
            $table->unsignedInteger('hourly_wage');
            $table->string('work_type'); // e.g. 'Yarı Zamanlı', 'Günlük'
            $table->json('perks')->nullable(); // Store tags as JSON array
            $table->boolean('is_urgent')->default(false);
            $table->timestamp('posted_at')->useCurrent();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_listings');
    }
};
