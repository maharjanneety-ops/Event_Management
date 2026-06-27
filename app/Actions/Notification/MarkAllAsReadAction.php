<?php

namespace App\Actions\Notification;

use App\Models\Notification;

class MarkAllAsReadAction
{
    public function execute(int $userId): void
    {
        Notification::where('user_id', $userId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);
    }
}
