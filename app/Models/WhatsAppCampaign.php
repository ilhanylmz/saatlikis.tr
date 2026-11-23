<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsAppCampaign extends Model
{
    protected $table = 'whatsapp_campaigns';

    protected $fillable = [
        'name',
        'template_id',
        'group_id',
        'recipient_filter',
        'variables_data',
        'status',
        'total_recipients',
        'sent_count',
        'delivered_count',
        'read_count',
        'failed_count',
        'scheduled_at',
        'sent_at',
    ];

    protected $casts = [
        'recipient_filter' => 'array',
        'variables_data' => 'array',
        'scheduled_at' => 'datetime',
        'sent_at' => 'datetime',
    ];

    public function template()
    {
        return $this->belongsTo(WhatsAppTemplate::class, 'template_id');
    }

    public function group()
    {
        return $this->belongsTo(\App\Models\WhatsAppGroup::class, 'group_id');
    }

    public function logs()
    {
        return $this->hasMany(WhatsAppLog::class, 'campaign_id');
    }

    public function scopeDraft($query)
    {
        return $query->where('status', 'draft');
    }

    public function scopeSent($query)
    {
        return $query->where('status', 'sent');
    }
}
