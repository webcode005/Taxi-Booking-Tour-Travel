<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstagramPost extends Model
{
    protected $fillable = [
        'caption_tr',
        'caption_en',
        'media_type',
        'image_url',
        'permalink',
        'sort_order',
    ];
}
