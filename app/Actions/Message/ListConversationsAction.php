<?php

namespace App\Actions\Message;

use App\Models\Conversation;

class ListConversationsAction
{
    public function execute(int $userId)
    {
        return Conversation::whereHas('users', fn ($q) => $q->where('user_id', $userId))
            ->with(['users', 'lastMessage.sender'])
            ->latest('updated_at')
            ->get();
    }
}
