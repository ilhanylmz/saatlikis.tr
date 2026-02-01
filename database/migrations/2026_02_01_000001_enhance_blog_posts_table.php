<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->integer('reading_time')->default(5)->after('content'); // Dakika cinsinden
            $table->integer('views')->default(0)->after('reading_time'); // Görüntülenme sayısı
            $table->boolean('is_featured')->default(false)->after('is_published'); // Öne çıkan
            $table->string('meta_keywords')->nullable()->after('seo_description'); // SEO keywords
            $table->string('og_image')->nullable()->after('image'); // Open Graph image
            $table->index('slug'); // Slug index
            $table->index('category'); // Category index
            $table->index('is_published'); // Published index
            $table->index('is_featured'); // Featured index
            $table->index('published_at'); // Published date index
        });
    }

    public function down(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->dropColumn(['reading_time', 'views', 'is_featured', 'meta_keywords', 'og_image']);
            $table->dropIndex(['slug']);
            $table->dropIndex(['category']);
            $table->dropIndex(['is_published']);
            $table->dropIndex(['is_featured']);
            $table->dropIndex(['published_at']);
        });
    }
};
