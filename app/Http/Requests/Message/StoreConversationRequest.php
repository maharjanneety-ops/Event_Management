<?php

namespace App\Http\Requests\Message;

use Illuminate\Foundation\Http\FormRequest;

class StoreConversationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'recipient_id' => ['required', 'exists:users,id', function ($attribute, $value, $fail) {
                if ((int) $value === (int) $this->user()->id) {
                    $fail('You cannot start a conversation with yourself.');
                }
            }],
            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ];
    }
}
