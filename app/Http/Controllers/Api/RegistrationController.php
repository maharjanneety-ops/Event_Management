<?php

namespace App\Http\Controllers\Api;

use App\Actions\Event\RegisterForEventAction;
use App\Actions\Event\CancelRegistrationAction;
use App\Actions\Event\ListAttendeesAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Event\RegisterEventRequest;
use App\Models\Registration;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RegistrationController extends Controller
{
    public function __construct(
        private RegisterForEventAction $registerAction,
        private CancelRegistrationAction $cancelAction,
        private ListAttendeesAction $listAttendeesAction,
    ) {}

    public function register(RegisterEventRequest $request): JsonResponse
    {
        $registration = $this->registerAction->execute($request->event_id, $request->user()->id);

        return response()->json([
            'data' => [
                'id' => $registration->id,
                'event_id' => $registration->event_id,
                'status' => $registration->status,
                'registered_at' => $registration->registered_at,
            ],
            'message' => 'Successfully registered for the event.',
        ], 201);
    }

    public function cancel(Request $request): JsonResponse
    {
        $validated = $request->validate(['event_id' => 'required|exists:events,id']);

        $this->cancelAction->execute($validated['event_id'], $request->user()->id);

        return response()->json(['message' => 'Registration cancelled successfully.']);
    }

    public function attendees(Request $request, int $id): JsonResponse
    {
        $attendees = $this->listAttendeesAction->execute($id, $request->user()->id);

        return response()->json($attendees);
    }

    public function myRegistrations(Request $request): JsonResponse
    {
        $registrations = Registration::with(['event.category', 'event.organizer'])
            ->latest('registered_at')
            ->get();

        return response()->json(['data' => $registrations]);
    }
}
