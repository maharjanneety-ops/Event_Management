<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\WaitlistEntry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WaitlistController extends Controller
{
    public function join(Request $request, Event $event): JsonResponse
    {
        $user = $request->user();

        $alreadyOnWaitlist = WaitlistEntry::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->where('status', 'waiting')
            ->exists();

        if ($alreadyOnWaitlist) {
            return response()->json(['message' => 'You are already on the waitlist for this event.'], 400);
        }

        if ($event->max_attendees > 0 && $event->registered_count < $event->max_attendees) {
            return response()->json(['message' => 'This event still has available spots. Please register instead.'], 400);
        }

        WaitlistEntry::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
            'status' => 'waiting',
        ]);

        return response()->json([
            'data' => ['event_id' => $event->id, 'status' => 'waiting'],
            'message' => 'You have been added to the waitlist.',
        ]);
    }

    public function leave(Request $request, Event $event): JsonResponse
    {
        $deleted = WaitlistEntry::where('user_id', $request->user()->id)
            ->where('event_id', $event->id)
            ->where('status', 'waiting')
            ->delete();

        if ($deleted) {
            return response()->json(['message' => 'Removed from waitlist.']);
        }

        return response()->json(['message' => 'You are not on the waitlist for this event.'], 400);
    }

    public function status(Request $request, Event $event): JsonResponse
    {
        $entry = WaitlistEntry::where('user_id', $request->user()->id)
            ->where('event_id', $event->id)
            ->first();

        return response()->json([
            'data' => [
                'on_waitlist' => $entry && $entry->status === 'waiting',
                'status' => $entry?->status ?? null,
                'position' => $entry ? WaitlistEntry::where('event_id', $event->id)
                    ->where('status', 'waiting')
                    ->where('created_at', '<', $entry->created_at)
                    ->count() + 1 : null,
            ],
        ]);
    }

    public function myWaitlists(Request $request): JsonResponse
    {
        $entries = WaitlistEntry::where('user_id', $request->user()->id)
            ->with('event.category')
            ->latest()
            ->get();

        return response()->json(['data' => $entries]);
    }
}
