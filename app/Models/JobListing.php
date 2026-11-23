<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class JobListing extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'company_id', 'title', 'category_icon', 'description', 'image_url',
        'location_city', 'location_district', 'location', 'hourly_wage', 
        'work_type', 'type', 'perks', 'benefits', 'is_urgent', 'is_featured',
        'posted_at', 'deadline', 'expires_at', 'status', 'salary_min', 'salary_max',
        'requirements', 'external_id'
    ];

    protected $casts = [
        'perks' => 'array',
        'benefits' => 'array',
        'is_urgent' => 'boolean',
        'is_featured' => 'boolean',
        'posted_at' => 'datetime',
        'deadline' => 'date',
        'expires_at' => 'datetime'
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    /**
     * Scope for filtering jobs.
     */
    public function scopeFilter($query, array $filters)
    {
        $query->when($filters['search'] ?? null, function ($query, $search) {
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', '%'.$search.'%')
                  ->orWhereHas('company', function($q) use ($search) {
                      $q->where('name', 'like', '%'.$search.'%');
                  });
            });
        });

        $query->when($filters['city'] ?? null, function ($query, $city) {
            $query->where('location_city', 'like', '%'.$city.'%');
        });

        $query->when($filters['type'] ?? null, function ($query, $type) {
             $query->where('work_type', $type);
        });

        $query->when($filters['wage'] ?? null, function ($query, $wage) {
            $query->where('hourly_wage', '>=', (int)$wage);
        });
    }
}
