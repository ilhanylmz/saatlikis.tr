<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('email_groups', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('color')->default('#3b82f6');
            $table->text('description')->nullable();
            $table->integer('recipient_count')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });

        // Pivot table for many-to-many relationship
        Schema::create('email_group_recipient', function (Blueprint $table) {
            $table->id();
            $table->foreignId('email_group_id')->constrained()->onDelete('cascade');
            $table->foreignId('email_recipient_id')->constrained()->onDelete('cascade');
            $table->timestamps();
            
            $table->unique(['email_group_id', 'email_recipient_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('email_group_recipient');
        Schema::dropIfExists('email_groups');
    }
};
