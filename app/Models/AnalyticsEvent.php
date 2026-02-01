<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnalyticsEvent extends Model
{
    protected $fillable = [
        'event_type',
        'page_url',
        'page_path',
        'element_text',
        'element_url',
        'search_term',
        'ip_address',
        'user_agent',
        'session_id'
    ];
}
