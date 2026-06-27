<?php

namespace App\Http\Controllers\Api;

use App\Actions\Message\CreateConversationAction;
use App\Actions\Message\SendMessageAction;
use App\Actions\Message\ListConversationsAction;
use App\Actions\Message\ShowConversationAction;
use App\Actions\Message\ListMessagesAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Message\StoreConversationRequest;
use App\Http\Requests\Message\StoreMessageRequest;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function __construct(
        private CreateConversationAction $createConversationAction,
        private SendMessageAction $sendMessageAction,
        private ListConversationsAction $listConversationsAction,
        private ShowConversationAction $showConversationAction,
        private ListMessagesAction $listMessagesAction,
    ) {}

    public function index(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $this->listConversationsAction->execute($request->user()->id),
        ]);
    }

    public function store(StoreConversationRequest $request): JsonResponse
    {
        $conversation = $this->createConversationAction->execute($request->validated(), $request->user()->id);

        return response()->json([
            'data' => $conversation,
            'message' => 'Message sent successfully.',
        ], 201);
    }

    public function show(Request $request, int $id): JsonResponse
    {
        return response()->json([
            'data' => $this->showConversationAction->execute($id, $request->user()->id),
        ]);
    }

    public function messages(Request $request): JsonResponse
    {
        $validated = $request->validate(['conversation_id' => 'required|exists:conversations,id']);

        return response()->json([
            'data' => $this->listMessagesAction->execute($validated['conversation_id'], $request->user()->id),
        ]);
    }

    public function send(StoreMessageRequest $request): JsonResponse
    {
        $message = $this->sendMessageAction->execute($request->conversation_id, $request->content, $request->user()->id);

        return response()->json([
            'data' => $message,
            'message' => 'Message sent successfully.',
        ], 201);
    }

    public function markRead(Request $request): JsonResponse
    {
        $validated = $request->validate(['conversation_id' => 'required|exists:conversations,id']);

        $conversation = Conversation::findOrFail($validated['conversation_id']);

        $isParticipant = $conversation->users()->where('user_id', $request->user()->id)->exists();
        if (!$isParticipant) {
            return response()->json(['message' => 'Not a participant.'], 403);
        }

        Message::where('conversation_id', $validated['conversation_id'])
            ->where('sender_id', '!=', $request->user()->id)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return response()->json(['message' => 'Messages marked as read.']);
    }
}
