<?php

namespace App\Actions\Message;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Validation\ValidationException;

class SendMessageAction
{
    public function execute(int $conversationId, string $content, int $senderId): Message
    {
        $conversation = Conversation::findOrFail($conversationId);

        $isParticipant = $conversation->users()->where('user_id', $senderId)->exists();
        if (!$isParticipant) {
            throw ValidationException::withMessages(['conversation' => 'You are not a participant in this conversation.']);
        }

        return Message::create([
            'conversation_id' => $conversationId,
            'sender_id' => $senderId,
            'content' => $content,
        ]);
    }
}
