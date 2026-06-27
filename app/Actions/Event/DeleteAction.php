<?php

namespace App\Actions\Event;

use App\Models\Event;

class DeleteAction
{
    public function execute(int $id, int $userId): void
    {
        $event = Event::where('organizer_id', $userId)->findOrFail($id);
        $event->delete();
    }
}
