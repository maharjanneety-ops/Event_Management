<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'role' => $this->role,
            'avatar' => $this->avatar,
            'phone' => $this->phone,
            'bio' => $this->bio,
            'location' => $this->location,
            'timezone' => $this->timezone,
            'onboarding_status' => $this->onboarding_status,
            'status' => $this->status,
            'email_verified_at' => $this->email_verified_at,
            'preferences' => $this->preferences,
            'created_at' => $this->created_at,
        ];
    }
}
