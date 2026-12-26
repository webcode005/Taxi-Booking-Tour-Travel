<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_settings', function (Blueprint $table): void {
            $table->string('key')->primary();
            $table->json('value');
            $table->timestamps();
        });

        Schema::create('tours', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->string('category'); // mahe-island, cruise, private, turkish, airport, luggage
            $table->string('title_en');
            $table->string('title_fr');
            $table->string('title_tr');
            $table->text('description_en');
            $table->text('description_fr');
            $table->text('description_tr');
            $table->string('duration');
            $table->decimal('price_eur', 10, 2)->nullable();
            $table->string('price_label')->default('Upon Request');
            $table->json('highlights')->nullable();
            $table->string('image_url')->nullable();
            $table->string('booking_url')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('destinations', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('island')->default('Mahé');
            $table->boolean('is_outside_mahe')->default(false);
            $table->text('description_en');
            $table->text('description_fr');
            $table->text('description_tr');
            $table->string('recommended_tour_slug')->nullable();
            $table->string('image_url')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('reviews', function (Blueprint $table): void {
            $table->id();
            $table->string('author_name');
            $table->string('origin_country')->nullable();
            $table->string('source')->default('direct'); // google, tripadvisor, direct
            $table->unsignedTinyInteger('rating');
            $table->text('comment');
            $table->string('service_used')->nullable();
            $table->enum('status', ['pending', 'published', 'hidden'])->default('pending');
            $table->date('visited_on')->nullable();
            $table->timestamps();
        });

        Schema::create('luggage_enquiries', function (Blueprint $table): void {
            $table->id();
            $table->string('reference_code')->unique();
            $table->string('customer_name');
            $table->string('email');
            $table->string('phone');
            $table->string('transfer_type');
            $table->string('collection_location');
            $table->string('delivery_location');
            $table->dateTime('collection_at');
            $table->dateTime('delivery_at');
            $table->unsignedInteger('suitcase_count');
            $table->string('luggage_details');
            $table->text('special_instructions')->nullable();
            $table->string('additional_contact')->nullable();
            $table->decimal('quoted_price_eur', 10, 2)->nullable();
            $table->enum('status', ['new', 'quoted', 'confirmed', 'completed', 'cancelled'])->default('new');
            $table->timestamps();
        });

        Schema::create('contact_enquiries', function (Blueprint $table): void {
            $table->id();
            $table->string('reference_code')->unique();
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('service_required');
            $table->date('travel_date')->nullable();
            $table->text('message');
            $table->enum('status', ['new', 'replied', 'closed'])->default('new');
            $table->timestamps();
        });

        Schema::create('instagram_posts', function (Blueprint $table): void {
            $table->id();
            $table->string('caption_tr');
            $table->string('caption_en');
            $table->string('media_type')->default('photo'); // photo | reel
            $table->string('image_url');
            $table->string('permalink');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('booking_intents', function (Blueprint $table): void {
            $table->id();
            $table->string('service_type');
            $table->date('preferred_date')->nullable();
            $table->unsignedTinyInteger('passengers')->default(2);
            $table->string('source_page')->default('/');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_intents');
        Schema::dropIfExists('instagram_posts');
        Schema::dropIfExists('contact_enquiries');
        Schema::dropIfExists('luggage_enquiries');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('destinations');
        Schema::dropIfExists('tours');
        Schema::dropIfExists('site_settings');
    }
};
