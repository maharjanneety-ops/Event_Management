<?php

namespace App\Http\Controllers\Api;

use App\Actions\Notification\ListNotificationsAction;
use App\Actions\Notification\MarkAsReadAction;
use App\Actions\Notification\MarkAllAsReadAction;
use App\Http\Controllers\Controller;
use App\Models\Notification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function __construct(
        private ListNotificationsAction $listAction,
        private MarkAsReadAction $markAsReadAction,
        private MarkAllAsReadAction $markAllAsReadAction,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $notifications = $this->listAction->execute($request->user()->id);
        $unreadCount = Notification::where('user_id', $request->user()->id)->whereNull('read_at')->count();

        return response()->json([
            'data' => $notifications,
            'meta' => ['unread_count' => $unreadCount],
        ]);
    }

    public function markAsRead(Request $request): JsonResponse
    {
        $validated = $request->validate(['id' => 'required|exists:notifications,id']);
        $this->markAsReadAction->execute($validated['id'], $request->user()->id);
        return response()->json(['message' => 'Notification marked as read.']);
    }

    public function markAllAsRead(Request $request): JsonResponse
    {
        $this->markAllAsReadAction->execute($request->user()->id);
        return response()->json(['message' => 'All notifications marked as read.']);
    }
}
