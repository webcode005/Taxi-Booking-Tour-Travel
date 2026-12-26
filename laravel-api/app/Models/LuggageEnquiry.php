<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LuggageEnquiry extends Model
{
    protected $fillable = [
        'reference_code',
        'customer_name',
        'email',
        'phone',
        'transfer_type',
        'collection_location',
        'delivery_location',
        'collection_at',
        'delivery_at',
        'suitcase_count',
        'luggage_details',
        'special_instructions',
        'additional_contact',
        'quoted_price_eur',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'collection_at' => 'datetime',
            'delivery_at' => 'datetime',
            'suitcase_count' => 'integer',
            'quoted_price_eur' => 'float',
        ];
    }
}
