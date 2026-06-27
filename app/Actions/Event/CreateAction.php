<?php

namespace App\Actions\Event;

use App\Models\Event;

class CreateAction
{
    public function execute(array $data, int $organizerId): Event
    {
        $data['organizer_id'] = $organizerId;

        if (isset($data['cover_image']) && $data['cover_image']) {
            $data['cover_image'] = $data['cover_image']->store('events', 'public');
        }

        return Event::create($data);
    }
}
