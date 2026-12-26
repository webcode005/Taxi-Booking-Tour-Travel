<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tour extends Model
{
    protected $fillable = [
        'slug',
        'category',
        'title_en',
        'title_fr',
        'title_tr',
        'description_en',
        'description_fr',
        'description_tr',
        'duration',
        'price_eur',
        'price_label',
        'highlights',
        'image_url',
        'booking_url',
        'is_featured',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'highlights' => 'array',
            'price_eur' => 'float',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
