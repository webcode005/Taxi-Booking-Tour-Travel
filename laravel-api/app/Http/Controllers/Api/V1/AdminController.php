<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\ContactEnquiry;
use App\Models\InstagramPost;
use App\Models\LuggageEnquiry;
use App\Models\Review;
use App\Models\SiteSetting;
use App\Models\Tour;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        return response()->json([
            'counts' => [
                'tours' => Tour::count(),
                'luggage_new' => LuggageEnquiry::where('status', 'new')->count(),
                'contact_new' => ContactEnquiry::where('status', 'new')->count(),
                'reviews_pending' => Review::where('status', 'pending')->count(),
            ],
            'tours' => Tour::orderBy('sort_order')->get(),
            'luggage_enquiries' => LuggageEnquiry::latest()->get(),
            'contact_enquiries' => ContactEnquiry::latest()->get(),
            'reviews' => Review::latest()->get(),
            'instagram_posts' => InstagramPost::orderBy('sort_order')->get(),
            'settings' => SiteSetting::query()->pluck('value', 'key')->all(),
        ]);
    }

    public function storeTour(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'string', 'max:40'],
            'title_en' => ['required', 'string', 'max:160'],
            'title_fr' => ['required', 'string', 'max:160'],
            'title_tr' => ['required', 'string', 'max:160'],
            'description_en' => ['required', 'string', 'max:2000'],
            'description_fr' => ['required', 'string', 'max:2000'],
            'description_tr' => ['required', 'string', 'max:2000'],
            'duration' => ['required', 'string', 'max:80'],
            'price_eur' => ['nullable', 'numeric', 'min:0'],
            'price_label' => ['required', 'string', 'max:80'],
            'highlights' => ['nullable', 'array'],
            'image_url' => ['nullable', 'url', 'max:500'],
            'booking_url' => ['nullable', 'url', 'max:500'],
            'is_featured' => ['boolean'],
        ]);

        $tour = Tour::create([
            ...$validated,
            'slug' => Str::slug($validated['title_en']) . '-' . Str::lower(Str::random(4)),
            'is_active' => true,
        ]);

        return response()->json(['data' => $tour], 201);
    }

    public function updateTour(Request $request, Tour $tour): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['sometimes', 'string', 'max:40'],
            'title_en' => ['sometimes', 'string', 'max:160'],
            'title_fr' => ['sometimes', 'string', 'max:160'],
            'title_tr' => ['sometimes', 'string', 'max:160'],
            'description_en' => ['sometimes', 'string', 'max:2000'],
            'description_fr' => ['sometimes', 'string', 'max:2000'],
            'description_tr' => ['sometimes', 'string', 'max:2000'],
            'duration' => ['sometimes', 'string', 'max:80'],
            'price_eur' => ['nullable', 'numeric', 'min:0'],
            'price_label' => ['sometimes', 'string', 'max:80'],
            'is_active' => ['sometimes', 'boolean'],
            'is_featured' => ['sometimes', 'boolean'],
        ]);

        $tour->update($validated);

        return response()->json(['data' => $tour]);
    }

    public function destroyTour(Tour $tour): JsonResponse
    {
        $tour->delete();

        return response()->json(['message' => 'Tour deleted.']);
    }

    public function allReviews(): JsonResponse
    {
        return response()->json(['data' => Review::latest()->get()]);
    }

    public function storeReview(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:100'],
            'origin_country' => ['nullable', 'string', 'max:80'],
            'source' => ['required', 'in:google,tripadvisor,direct'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['required', 'string', 'max:1500'],
            'service_used' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:pending,published,hidden'],
        ]);

        $review = Review::create($validated);

        return response()->json(['data' => $review], 201);
    }

    public function updateReviewStatus(Request $request, Review $review): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,published,hidden'],
        ]);

        $review->update($validated);

        return response()->json(['data' => $review]);
    }

    public function destroyReview(Review $review): JsonResponse
    {
        $review->delete();

        return response()->json(['message' => 'Review removed.']);
    }

    public function luggageEnquiries(): JsonResponse
    {
        return response()->json(['data' => LuggageEnquiry::latest()->get()]);
    }

    public function updateLuggageStatus(Request $request, LuggageEnquiry $enquiry): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,quoted,confirmed,completed,cancelled'],
            'quoted_price_eur' => ['nullable', 'numeric', 'min:0'],
        ]);

        $enquiry->update($validated);

        return response()->json(['data' => $enquiry]);
    }

    public function contactEnquiries(): JsonResponse
    {
        return response()->json(['data' => ContactEnquiry::latest()->get()]);
    }

    public function updateContactStatus(Request $request, ContactEnquiry $enquiry): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,replied,closed'],
        ]);

        $enquiry->update($validated);

        return response()->json(['data' => $enquiry]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $allowedKeys = [
            'sy_ride_url',
            'google_play_url',
            'app_store_url',
            'whatsapp_primary',
            'whatsapp_secondary',
            'contact_email',
            'instagram_url',
            'instagram_turkish_handle',
            'instagram_turkish_url',
            'facebook_url',
            'youtube_url',
            'google_business_url',
            'tripadvisor_url',
            'announcement_en',
            'announcement_fr',
            'announcement_tr',
            'hero_headline_en',
            'hero_subtitle_en',
            'luggage_pricing_note',
        ];

        $updates = $request->only($allowedKeys);
        foreach ($updates as $key => $val) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $val]);
        }

        return response()->json(['settings' => SiteSetting::query()->pluck('value', 'key')->all()]);
    }

    public function storeInstagramPost(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'caption_tr' => ['required', 'string', 'max:280'],
            'caption_en' => ['required', 'string', 'max:280'],
            'media_type' => ['required', 'in:photo,reel'],
            'image_url' => ['required', 'string', 'max:500'],
            'permalink' => ['required', 'url', 'max:500'],
        ]);

        $post = InstagramPost::create($validated);

        return response()->json(['data' => $post], 201);
    }

    public function destroyInstagramPost(InstagramPost $post): JsonResponse
    {
        $post->delete();

        return response()->json(['message' => 'Instagram item deleted.']);
    }
}
