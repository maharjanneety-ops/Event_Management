<?php

namespace App\Actions\Event;

use App\Models\Registration;
use App\Models\Notification;
use Illuminate\Validation\ValidationException;

class CancelRegistrationAction
{
    public function execute(int $eventId, int $userId): void
    {
        $registration = Registration::where('user_id', $userId)
            ->where('event_id', $eventId)
            ->where('status', 'confirmed')
            ->first();

        if (!$registration) {
            throw ValidationException::withMessages(['registration' => 'No active registration found.']);
        }

        $registration->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
        ]);

        $event = $registration->event;
        if ($event->registered_count > 0) {
            $event->decrement('registered_count');
        }

        Notification::create([
            'user_id' => $event->organizer_id,
            'type' => 'cancellation',
            'title' => 'Registration Cancelled',
            'message' => "A user has cancelled their registration for: {$event->title}",
        ]);
    }
}
