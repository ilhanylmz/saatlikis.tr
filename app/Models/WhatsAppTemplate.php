<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsAppTemplate extends Model
{
    protected $table = 'whatsapp_templates';

    protected $fillable = [
        'name',
        'template_id',
        'language',
        'category',
        'header_type',
        'header_content',
        'media_url',
        'media_type',
        'body',
        'footer',
        'buttons',
        'variables',
        'status',
        'is_active',
    ];

    protected $casts = [
        'buttons' => 'array',
        'variables' => 'array',
        'is_active' => 'boolean',
    ];

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeApproved($query)
    {
        return $query->where('status', 'approved');
    }

    public function campaigns()
    {
        return $this->hasMany(WhatsAppCampaign::class, 'template_id');
    }

    public function logs()
    {
        return $this->hasMany(WhatsAppLog::class, 'template_id');
    }
}
