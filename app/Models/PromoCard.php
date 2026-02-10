<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PromoCard extends Model
{
    protected $fillable = [
        'type',
        'title',
        'description',
        'image_url',
        'button_text',
        'button_url',
        'is_active',
        'display_frequency',
        'order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'display_frequency' => 'integer',
        'order' => 'integer',
    ];

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeOrdered($query)
    {
        return $query->orderBy('order');
    }
}
