<?php

namespace App\Actions\Message;

use App\Models\Conversation;
use Illuminate\Validation\ValidationException;

class ShowConversationAction
{
    public function execute(int $id, int $userId): Conversation
    {
        $conversation = Conversation::with(['users', 'messages.sender'])->findOrFail($id);

        $isParticipant = $conversation->users()->where('user_id', $userId)->exists();
        if (!$isParticipant) {
            throw ValidationException::withMessages(['conversation' => 'You are not a participant in this conversation.']);
        }

        return $conversation;
    }
}
