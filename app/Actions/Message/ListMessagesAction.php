<?php

namespace App\Actions\Message;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Validation\ValidationException;

class ListMessagesAction
{
    public function execute(int $conversationId, int $userId)
    {
        $conversation = Conversation::findOrFail($conversationId);

        $isParticipant = $conversation->users()->where('user_id', $userId)->exists();
        if (!$isParticipant) {
            throw ValidationException::withMessages(['conversation' => 'You are not a participant in this conversation.']);
        }

        return Message::where('conversation_id', $conversationId)
            ->with('sender')
            ->orderBy('created_at')
            ->get();
    }
}
