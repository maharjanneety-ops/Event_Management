<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use App\Models\Event;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function toggle(Request $request, Event $event): JsonResponse
    {
        $user = $request->user();

        $favorite = Favorite::where('user_id', $user->id)
            ->where('event_id', $event->id)
            ->first();

        if ($favorite) {
            $favorite->delete();
            return response()->json(['data' => ['favorited' => false], 'message' => 'Removed from favorites.']);
        }

        Favorite::create([
            'user_id' => $user->id,
            'event_id' => $event->id,
        ]);

        return response()->json(['data' => ['favorited' => true], 'message' => 'Added to favorites.']);
    }

    public function status(Request $request, Event $event): JsonResponse
    {
        $favorited = Favorite::where('user_id', $request->user()->id)
            ->where('event_id', $event->id)
            ->exists();

        return response()->json(['data' => ['favorited' => $favorited]]);
    }

    public function index(Request $request): JsonResponse
    {
        $favorites = Favorite::where('user_id', $request->user()->id)
            ->with('event.category', 'event.organizer')
            ->latest()
            ->get()
            ->pluck('event');

        return response()->json(['data' => $favorites]);
    }
}
