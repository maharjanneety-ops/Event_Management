<?php

namespace App\Actions\Notification;

use App\Models\Notification;

class MarkAsReadAction
{
    public function execute(int $id, int $userId): void
    {
        Notification::where('id', $id)->where('user_id', $userId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);
    }
}
