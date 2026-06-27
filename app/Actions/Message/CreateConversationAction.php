<?php

namespace App\Actions\Message;

use App\Models\Conversation;
use App\Models\Message;

class CreateConversationAction
{
    public function execute(array $data, int $senderId): Conversation
    {
        $conversation = Conversation::create([
            'subject' => $data['subject'] ?? null,
        ]);

        $conversation->users()->attach([$senderId, $data['recipient_id']]);

        if (!empty($data['message'])) {
            Message::create([
                'conversation_id' => $conversation->id,
                'sender_id' => $senderId,
                'content' => $data['message'],
            ]);
        }

        return $conversation->load(['users', 'messages']);
    }
}
