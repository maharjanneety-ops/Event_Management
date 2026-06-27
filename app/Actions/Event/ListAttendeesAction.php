<?php

namespace App\Actions\Event;

use App\Models\Event;
use Illuminate\Validation\ValidationException;

class ListAttendeesAction
{
    public function execute(int $eventId, int $userId)
    {
        $event = Event::with(['organizer'])->findOrFail($eventId);

        if ($event->organizer_id !== $userId) {
            throw ValidationException::withMessages(['event' => 'You are not the organizer of this event.']);
        }

        return $event->registrations()
            ->with('user')
            ->latest('registered_at')
            ->paginate(20);
    }
}
