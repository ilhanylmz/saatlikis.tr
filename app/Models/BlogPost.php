<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class BlogPost extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title', 'slug', 'content', 'excerpt', 'image', 'og_image',
        'category', 'tags', 'author', 'author_image',
        'is_published', 'is_featured', 'published_at', 
        'seo_title', 'seo_description', 'meta_keywords',
        'reading_time', 'views'
    ];

    protected $casts = [
        'tags' => 'array',
        'meta_keywords' => 'array',
        'is_published' => 'boolean',
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
        'reading_time' => 'integer',
        'views' => 'integer',
    ];

    protected $appends = ['formatted_date', 'read_time_text'];

    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($post) {
            // Auto-generate slug if empty
            if (empty($post->slug)) {
                $post->slug = static::generateUniqueSlug($post->title);
            }
            
            // Auto-calculate reading time if empty
            if (empty($post->reading_time) && !empty($post->content)) {
                $post->reading_time = static::calculateReadingTime($post->content);
            }
            
            // Auto-generate SEO fields if empty
            if (empty($post->seo_title)) {
                $post->seo_title = Str::limit($post->title, 60);
            }
            
            if (empty($post->seo_description) && !empty($post->excerpt)) {
                $post->seo_description = Str::limit(strip_tags($post->excerpt), 155);
            }
        });
        
        static::updating(function ($post) {
            // Recalculate reading time if content changed
            if ($post->isDirty('content')) {
                $post->reading_time = static::calculateReadingTime($post->content);
            }
        });
    }

    // Scopes
    public function scopePublished($query)
    {
        return $query->where('is_published', true)
                    ->where('published_at', '<=', now())
                    ->orderBy('published_at', 'desc');
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    public function scopeSearch($query, $search)
    {
        return $query->where(function($q) use ($search) {
            $q->where('title', 'like', "%{$search}%")
              ->orWhere('excerpt', 'like', "%{$search}%")
              ->orWhere('content', 'like', "%{$search}%")
              ->orWhere('meta_keywords', 'like', "%{$search}%");
        });
    }

    // Accessors
    public function getFormattedDateAttribute()
    {
        if (!$this->published_at) return null;
        
        $months = [
            1 => 'Ocak', 2 => 'Şubat', 3 => 'Mart', 4 => 'Nisan',
            5 => 'Mayıs', 6 => 'Haziran', 7 => 'Temmuz', 8 => 'Ağustos',
            9 => 'Eylül', 10 => 'Ekim', 11 => 'Kasım', 12 => 'Aralık'
        ];
        
        return $this->published_at->format('d') . ' ' . 
               $months[$this->published_at->format('n')] . ' ' . 
               $this->published_at->format('Y');
    }

    public function getReadTimeTextAttribute()
    {
        return $this->reading_time . ' dk okuma';
    }

    // Helper Methods
    public static function generateUniqueSlug($title, $id = null)
    {
        // Türkçe karakterleri dönüştür
        $slug = static::turkishSlug($title);
        
        // Benzersiz slug oluştur
        $originalSlug = $slug;
        $count = 1;
        
        while (static::where('slug', $slug)->when($id, function($q) use ($id) {
            return $q->where('id', '!=', $id);
        })->exists()) {
            $slug = $originalSlug . '-' . $count++;
        }
        
        return $slug;
    }

    public static function turkishSlug($text)
    {
        // Türkçe karakterleri İngilizce karşılıklarına çevir
        $turkish = ['ı', 'ğ', 'ü', 'ş', 'ö', 'ç', 'İ', 'Ğ', 'Ü', 'Ş', 'Ö', 'Ç'];
        $english = ['i', 'g', 'u', 's', 'o', 'c', 'i', 'g', 'u', 's', 'o', 'c'];
        $text = str_replace($turkish, $english, $text);
        
        return Str::slug($text);
    }

    public static function calculateReadingTime($content)
    {
        // HTML taglerini temizle
        $text = strip_tags($content);
        
        // Kelime sayısını hesapla
        $wordCount = str_word_count($text);
        
        // Ortalama okuma hızı: 200 kelime/dakika
        $minutes = ceil($wordCount / 200);
        
        return max(1, $minutes); // En az 1 dakika
    }

    public function incrementViews($ip = null)
    {
        // Aynı IP 1 saat içinde tekrar sayılmaz
        if ($ip) {
            $cacheKey = "blog_view_{$this->id}_{$ip}";
            if (\Illuminate\Support\Facades\Cache::has($cacheKey)) {
                return;
            }
            \Illuminate\Support\Facades\Cache::put($cacheKey, true, 3600);
        }

        $this->increment('views');
    }

    // Related Posts
    public function getRelatedPosts($limit = 3)
    {
        return static::published()
            ->where('id', '!=', $this->id)
            ->where('category', $this->category)
            ->take($limit)
            ->get();
    }
}
