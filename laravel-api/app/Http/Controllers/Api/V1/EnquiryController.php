<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\ContactEnquiry;
use App\Models\LuggageEnquiry;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class EnquiryController extends Controller
{
    public function storeLuggage(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:40'],
            'transfer_type' => ['required', 'string', 'max:80'],
            'collection_location' => ['required', 'string', 'max:200'],
            'delivery_location' => ['required', 'string', 'max:200'],
            'collection_at' => ['required', 'date'],
            'delivery_at' => ['required', 'date', 'after_or_equal:collection_at'],
            'suitcase_count' => ['required', 'integer', 'min:1', 'max:50'],
            'luggage_details' => ['required', 'string', 'max:300'],
            'special_instructions' => ['nullable', 'string', 'max:1000'],
            'additional_contact' => ['nullable', 'string', 'max:160'],
        ]);

        $reference = 'SYL-' . date('Y') . '-' . strtoupper(Str::random(4));
        $enquiry = LuggageEnquiry::create([
            ...$validated,
            'reference_code' => $reference,
            'status' => 'new',
        ]);

        return response()->json([
            'message' => 'Luggage transfer enquiry received. Our team will confirm pricing and schedule shortly.',
            'data' => $enquiry,
        ], 201);
    }

    public function storeContact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:40'],
            'service_required' => ['required', 'string', 'max:100'],
            'travel_date' => ['nullable', 'date'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $reference = 'SYC-' . date('Y') . '-' . strtoupper(Str::random(4));
        $enquiry = ContactEnquiry::create([
            ...$validated,
            'reference_code' => $reference,
            'status' => 'new',
        ]);

        return response()->json([
            'message' => 'Thank you for contacting SY Taxi Touring. We will respond promptly.',
            'data' => $enquiry,
        ], 201);
    }

    public function storeReview(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:100'],
            'origin_country' => ['nullable', 'string', 'max:80'],
            'source' => ['nullable', 'in:google,tripadvisor,direct'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['required', 'string', 'min:10', 'max:1500'],
            'service_used' => ['nullable', 'string', 'max:100'],
            'visited_on' => ['nullable', 'date'],
        ]);

        $review = Review::create([
            ...$validated,
            'source' => $validated['source'] ?? 'direct',
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Thank you for sharing your feedback. It will appear after owner verification.',
            'data' => $review,
        ], 201);
    }

    public function recordBookingIntent(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'service_type' => ['required', 'string', 'max:80'],
            'preferred_date' => ['nullable', 'date'],
            'passengers' => ['nullable', 'integer', 'min:1', 'max:25'],
            'source_page' => ['nullable', 'string', 'max:120'],
        ]);

        DB::table('booking_intents')->insert([
            'service_type' => $validated['service_type'],
            'preferred_date' => $validated['preferred_date'] ?? null,
            'passengers' => $validated['passengers'] ?? 2,
            'source_page' => $validated['source_page'] ?? '/',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['status' => 'recorded'], 201);
    }
}
