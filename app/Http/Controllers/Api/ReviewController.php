<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Review;
use App\Models\Registration;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'event_id' => 'required|exists:events,id',
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'nullable|string|max:1000',
        ]);

        $user = $request->user();

        $attended = Registration::where('user_id', $user->id)
            ->where('event_id', $validated['event_id'])
            ->where('status', 'confirmed')
            ->exists();

        if (!$attended) {
            return response()->json(['message' => 'You can only review events you registered for.'], 403);
        }

        $existing = Review::where('event_id', $validated['event_id'])
            ->where('user_id', $user->id)
            ->first();

        if ($existing) {
            $existing->update($validated);
            $review = $existing;
        } else {
            $review = Review::create([
                'event_id' => $validated['event_id'],
                'user_id' => $user->id,
                'rating' => $validated['rating'],
                'review' => $validated['review'] ?? null,
            ]);
        }

        return response()->json([
            'data' => $review->load('user'),
            'message' => $existing ? 'Review updated.' : 'Review submitted.',
        ]);
    }

    public function forEvent(Event $event): JsonResponse
    {
        $reviews = Review::where('event_id', $event->id)
            ->with('user')
            ->latest()
            ->get();

        $average = $reviews->avg('rating');
        $count = $reviews->count();

        return response()->json([
            'data' => [
                'reviews' => $reviews,
                'average_rating' => $average ? round($average, 1) : 0,
                'total_reviews' => $count,
                'distribution' => [
                    5 => $reviews->where('rating', 5)->count(),
                    4 => $reviews->where('rating', 4)->count(),
                    3 => $reviews->where('rating', 3)->count(),
                    2 => $reviews->where('rating', 2)->count(),
                    1 => $reviews->where('rating', 1)->count(),
                ],
            ],
        ]);
    }
}
