<?php

namespace App\Http\Requests\Event;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'string', 'max:255'],
            'description' => ['sometimes', 'string'],
            'category_id' => ['sometimes', 'exists:categories,id'],
            'venue_name' => ['sometimes', 'string', 'max:255'],
            'venue_address' => ['nullable', 'string', 'max:255'],
            'venue_city' => ['nullable', 'string', 'max:255'],
            'venue_country' => ['nullable', 'string', 'max:255'],
            'start_datetime' => ['sometimes', 'date'],
            'end_datetime' => ['sometimes', 'date', 'after:start_datetime'],
            'timezone' => ['nullable', 'string', 'max:50'],
            'max_attendees' => ['sometimes', 'integer', 'min:0'],
            'status' => ['nullable', 'in:draft,published,cancelled,completed'],
            'cover_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
            'is_featured' => ['nullable', 'boolean'],
            'price' => ['nullable', 'numeric', 'min:0'],
        ];
    }
}
