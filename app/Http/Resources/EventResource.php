<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EventResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'category_id' => $this->category_id,
            'category' => new CategoryResource($this->whenLoaded('category')),
            'venue_name' => $this->venue_name,
            'venue_address' => $this->venue_address,
            'venue_city' => $this->venue_city,
            'venue_country' => $this->venue_country,
            'start_datetime' => $this->start_datetime,
            'end_datetime' => $this->end_datetime,
            'timezone' => $this->timezone,
            'max_attendees' => $this->max_attendees,
            'registered_count' => $this->registered_count,
            'status' => $this->status,
            'cover_image' => $this->cover_image
                ? (str_starts_with($this->cover_image, 'http') ? $this->cover_image : url('storage/' . $this->cover_image))
                : null,
            'is_featured' => $this->is_featured,
            'price' => (float) $this->price,
            'organizer_id' => $this->organizer_id,
            'organizer' => new UserResource($this->whenLoaded('organizer')),
            'created_at' => $this->created_at,
        ];
    }
}
