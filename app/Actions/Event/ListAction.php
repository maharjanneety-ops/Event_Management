<?php

namespace App\Actions\Event;

use App\Models\Event;

class ListAction
{
    public function execute(array $filters = [])
    {
        $query = Event::with(['category', 'organizer']);

        if (!empty($filters['organizer_id'])) {
            $query->where('organizer_id', $filters['organizer_id']);
        }

        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (!empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('venue_name', 'like', "%{$search}%")
                  ->orWhere('venue_city', 'like', "%{$search}%");
            });
        }

        return $query->latest()->paginate(12);
    }
}
