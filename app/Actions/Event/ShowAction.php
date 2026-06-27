<?php

namespace App\Actions\Event;

use App\Models\Event;

class ShowAction
{
    public function execute(int $id): Event
    {
        return Event::with(['category', 'organizer'])->findOrFail($id);
    }
}
