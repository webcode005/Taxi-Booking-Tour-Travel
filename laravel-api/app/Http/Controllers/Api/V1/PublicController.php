<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\InstagramPost;
use App\Models\Review;
use App\Models\SiteSetting;
use App\Models\Tour;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function bootstrap(): JsonResponse
    {
        return response()->json([
            'settings' => $this->settingsMap(),
            'tours' => Tour::where('is_active', true)->orderBy('sort_order')->get(),
            'destinations' => Destination::orderBy('sort_order')->get(),
            'reviews' => Review::where('status', 'published')->latest()->get(),
            'instagram_posts' => InstagramPost::orderBy('sort_order')->get(),
        ]);
    }

    public function settings(): JsonResponse
    {
        return response()->json($this->settingsMap());
    }

    public function tours(Request $request): JsonResponse
    {
        $query = Tour::where('is_active', true)->orderBy('sort_order');

        if ($request->filled('category') && $request->string('category')->toString() !== 'all') {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json(['data' => $query->get()]);
    }

    public function tourShow(string $slug): JsonResponse
    {
        $tour = Tour::where('slug', $slug)->where('is_active', true)->firstOrFail();

        return response()->json(['data' => $tour]);
    }

    public function destinations(): JsonResponse
    {
        return response()->json(['data' => Destination::orderBy('sort_order')->get()]);
    }

    public function reviews(): JsonResponse
    {
        return response()->json([
            'data' => Review::where('status', 'published')->latest()->get(),
        ]);
    }

    public function instagramPosts(): JsonResponse
    {
        return response()->json(['data' => InstagramPost::orderBy('sort_order')->get()]);
    }

    private function settingsMap(): array
    {
        return SiteSetting::query()->pluck('value', 'key')->all();
    }
}
