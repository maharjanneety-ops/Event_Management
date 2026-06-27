<?php

namespace App\Actions\Event;

use App\Models\Event;
use App\Models\Registration;
use App\Models\Notification;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class RegisterForEventAction
{
    public function execute(int $eventId, int $userId): Registration
    {
        $event = Event::findOrFail($eventId);

        if ($event->status !== 'published') {
            throw ValidationException::withMessages(['event' => 'This event is not open for registration.']);
        }

        if ($event->max_attendees > 0 && $event->registered_count >= $event->max_attendees) {
            throw ValidationException::withMessages(['event' => 'This event is fully booked.']);
        }

        $exists = Registration::where('user_id', $userId)->where('event_id', $eventId)->exists();
        if ($exists) {
            throw ValidationException::withMessages(['event' => 'You are already registered for this event.']);
        }

        $registration = Registration::create([
            'user_id' => $userId,
            'event_id' => $eventId,
            'status' => 'confirmed',
            'ticket_qr' => 'TKT-' . strtoupper(Str::random(8)) . '-' . $eventId . '-' . $userId,
            'registered_at' => now(),
        ]);

        $event->increment('registered_count');

        Notification::create([
            'user_id' => $event->organizer_id,
            'type' => 'registration',
            'title' => 'New Registration',
            'message' => "A user has registered for your event: {$event->title}",
        ]);

        return $registration;
    }
}
