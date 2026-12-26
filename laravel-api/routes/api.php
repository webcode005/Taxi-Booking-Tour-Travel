<?php

use App\Http\Controllers\Api\V1\AdminAuthController;
use App\Http\Controllers\Api\V1\AdminController;
use App\Http\Controllers\Api\V1\EnquiryController;
use App\Http\Controllers\Api\V1\PublicController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    // Public catalog & content endpoints
    Route::get('/settings', [PublicController::class, 'settings']);
    Route::get('/tours', [PublicController::class, 'tours']);
    Route::get('/tours/{slug}', [PublicController::class, 'tourShow']);
    Route::get('/destinations', [PublicController::class, 'destinations']);
    Route::get('/reviews', [PublicController::class, 'reviews']);
    Route::get('/instagram-posts', [PublicController::class, 'instagramPosts']);
    Route::get('/bootstrap', [PublicController::class, 'bootstrap']);

    // Public enquiry & visitor review submission endpoints (rate-limited)
    Route::middleware('throttle:15,1')->group(function (): void {
        Route::post('/luggage-enquiries', [EnquiryController::class, 'storeLuggage']);
        Route::post('/contact-enquiries', [EnquiryController::class, 'storeContact']);
        Route::post('/reviews', [EnquiryController::class, 'storeReview']);
        Route::post('/booking-intents', [EnquiryController::class, 'recordBookingIntent']);
    });

    // Owner Admin Auth (Sanctum Bearer Token)
    Route::prefix('admin')->group(function (): void {
        Route::get('/status', [AdminAuthController::class, 'status']);
        Route::post('/setup', [AdminAuthController::class, 'setup']);
        Route::post('/login', [AdminAuthController::class, 'login'])->middleware('throttle:10,1');

        Route::middleware('auth:sanctum')->group(function (): void {
            Route::post('/logout', [AdminAuthController::class, 'logout']);
            Route::get('/dashboard', [AdminController::class, 'dashboard']);

            // Tours management
            Route::post('/tours', [AdminController::class, 'storeTour']);
            Route::put('/tours/{tour}', [AdminController::class, 'updateTour']);
            Route::delete('/tours/{tour}', [AdminController::class, 'destroyTour']);

            // Reviews moderation
            Route::get('/reviews', [AdminController::class, 'allReviews']);
            Route::post('/reviews', [AdminController::class, 'storeReview']);
            Route::patch('/reviews/{review}', [AdminController::class, 'updateReviewStatus']);
            Route::delete('/reviews/{review}', [AdminController::class, 'destroyReview']);

            // Incoming enquiries
            Route::get('/luggage-enquiries', [AdminController::class, 'luggageEnquiries']);
            Route::patch('/luggage-enquiries/{enquiry}', [AdminController::class, 'updateLuggageStatus']);
            Route::get('/contact-enquiries', [AdminController::class, 'contactEnquiries']);
            Route::patch('/contact-enquiries/{enquiry}', [AdminController::class, 'updateContactStatus']);

            // Site settings & Turkish / SY Ride / Social configuration
            Route::put('/settings', [AdminController::class, 'updateSettings']);

            // Instagram gallery curation
            Route::post('/instagram-posts', [AdminController::class, 'storeInstagramPost']);
            Route::delete('/instagram-posts/{post}', [AdminController::class, 'destroyInstagramPost']);
        });
    });
});
