<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class EmailRecipient extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'email',
        'name',
        'tags',
        'is_active',
        'is_unsubscribed',
        'notes',
        'unsubscribe_token',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_active' => 'boolean',
        'is_unsubscribed' => 'boolean',
    ];

    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($recipient) {
            if (empty($recipient->unsubscribe_token)) {
                $recipient->unsubscribe_token = \Str::random(32);
            }
        });
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeWithTag($query, $tag)
    {
        return $query->whereJsonContains('tags', $tag);
    }

    public function groups()
    {
        return $this->belongsToMany(EmailGroup::class, 'email_group_recipient');
    }
}
