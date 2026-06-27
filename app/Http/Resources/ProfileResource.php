<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProfileResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'avatar' => $this->avatar ? url('storage/' . $this->avatar) : null,
            'phone' => $this->phone,
            'bio' => $this->bio,
            'location' => $this->location,
            'timezone' => $this->timezone,
            'role' => $this->role,
            'created_at' => $this->created_at,
        ];
    }
}
