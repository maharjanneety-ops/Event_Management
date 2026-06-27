<?php

namespace App\Actions\Notification;

use App\Models\Notification;

class ListNotificationsAction
{
    public function execute(int $userId)
    {
        return Notification::where('user_id', $userId)
            ->latest()
            ->take(50)
            ->get();
    }
}
