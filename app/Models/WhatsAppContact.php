<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class WhatsAppContact extends Model
{
    use SoftDeletes;

    protected $table = 'whatsapp_contacts';

    protected $fillable = [
        'phone',
        'name',
        'company_name',
        'city',
        'district',
        'email',
        'tags',
        'is_active',
        'is_opted_out',
        'opted_out_at',
        'notes',
        'opt_out_token',
        'external_id',
        'source',
        'synced_at',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_active' => 'boolean',
        'is_opted_out' => 'boolean',
        'opted_out_at' => 'datetime',
        'synced_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($contact) {
            if (empty($contact->opt_out_token)) {
                $contact->opt_out_token = \Str::random(32);
            }
        });
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true)->where('is_opted_out', false);
    }

    public function scopeWithTag($query, $tag)
    {
        return $query->whereJsonContains('tags', $tag);
    }

    public function groups()
    {
        return $this->belongsToMany(WhatsAppGroup::class, 'whatsapp_group_contact', 'contact_id', 'group_id');
    }

    public function logs()
    {
        return $this->hasMany(WhatsAppLog::class, 'contact_id');
    }
}
