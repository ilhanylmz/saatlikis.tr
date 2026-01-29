<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    use HasFactory;

    protected $fillable = ['email', 'unsubscribe_token', 'is_active'];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            $model->unsubscribe_token = \Illuminate\Support\Str::random(64);
        });
    }

    public function getRouteKeyName()
    {
        return 'unsubscribe_token';
    }
}
