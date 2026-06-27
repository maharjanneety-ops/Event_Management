<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Event extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'category_id', 'venue_name', 'venue_address',
        'venue_city', 'venue_country', 'start_datetime', 'end_datetime', 'timezone',
        'max_attendees', 'registered_count', 'status', 'cover_image', 'is_featured', 'price', 'organizer_id',
    ];

    protected function casts(): array
    {
        return [
            'start_datetime' => 'datetime',
            'end_datetime' => 'datetime',
            'is_featured' => 'boolean',
            'price' => 'decimal:2',
            'max_attendees' => 'integer',
            'registered_count' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::creating(fn (Event $event) => $event->slug = $event->slug ?: Str::slug($event->title));
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function organizer()
    {
        return $this->belongsTo(User::class, 'organizer_id');
    }

    public function registrations()
    {
        return $this->hasMany(Registration::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }

    public function waitlist()
    {
        return $this->hasMany(WaitlistEntry::class);
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeOwnedBy($query, $userId)
    {
        return $query->where('organizer_id', $userId);
    }

    public function getAverageRatingAttribute()
    {
        return $this->reviews()->avg('rating');
    }
}
