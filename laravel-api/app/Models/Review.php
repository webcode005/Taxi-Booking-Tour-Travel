<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'author_name',
        'origin_country',
        'source',
        'rating',
        'comment',
        'service_used',
        'status',
        'visited_on',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'integer',
            'visited_on' => 'date',
        ];
    }
}
