<?php

namespace App\Actions\Event;

use App\Models\Event;
use Illuminate\Support\Facades\Storage;

class UpdateAction
{
    public function execute(int $id, array $data, int $userId): Event
    {
        $event = Event::where('organizer_id', $userId)->findOrFail($id);

        if (isset($data['cover_image']) && $data['cover_image']) {
            if ($event->cover_image) Storage::disk('public')->delete($event->cover_image);
            $data['cover_image'] = $data['cover_image']->store('events', 'public');
        }

        $event->update($data);
        return $event->fresh();
    }
}
