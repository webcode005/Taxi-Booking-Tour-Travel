<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Destination extends Model
{
    protected $fillable = [
        'slug',
        'name',
        'island',
        'is_outside_mahe',
        'description_en',
        'description_fr',
        'description_tr',
        'recommended_tour_slug',
        'image_url',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_outside_mahe' => 'boolean',
        ];
    }
}
