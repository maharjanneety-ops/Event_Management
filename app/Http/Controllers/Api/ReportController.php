<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class ReportController extends Controller
{
    public function summary(): JsonResponse
    {
        return response()->json([
            'data' => [
                'total_users' => User::count(),
                'total_events' => Event::count(),
                'total_registrations' => Registration::where('status', 'confirmed')->count(),
                'active_events' => Event::where('status', 'published')->count(),
                'organizers_count' => User::where('role', 'organizer')->count(),
            ],
        ]);
    }

    public function registrationsOverTime(): JsonResponse
    {
        $data = Registration::where('status', 'confirmed')
            ->where('created_at', '>=', now()->subDays(30))
            ->selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json(['data' => $data]);
    }

    public function eventsByCategory(): JsonResponse
    {
        $data = Event::selectRaw('category_id, COUNT(*) as count')
            ->with('category')
            ->groupBy('category_id')
            ->get()
            ->map(fn ($e) => [
                'category' => $e->category?->name ?? 'Uncategorized',
                'count' => (int) $e->count,
            ]);

        return response()->json(['data' => $data]);
    }
}
