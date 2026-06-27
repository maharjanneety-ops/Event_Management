<?php

namespace App\Actions\Event;

use App\Models\Event;

class SearchAction
{
    public function execute(array $filters = [])
    {
        $query = Event::with(['category', 'organizer'])->published();

        if (!empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('venue_name', 'like', "%{$search}%")
                  ->orWhere('venue_city', 'like', "%{$search}%");
            });
        }

        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (!empty($filters['city'])) {
            $query->where('venue_city', $filters['city']);
        }

        if (!empty($filters['date_from'])) {
            $query->where('start_datetime', '>=', $filters['date_from']);
        }

        if (!empty($filters['date_to'])) {
            $query->where('end_datetime', '<=', $filters['date_to']);
        }

        if (!empty($filters['featured'])) {
            $query->where('is_featured', true);
        }

        $perPage = !empty($filters['limit']) ? (int) $filters['limit'] : 12;

        return $query->orderBy('start_datetime')->paginate(min($perPage, 50));
    }
}
