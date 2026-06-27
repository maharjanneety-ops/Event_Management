<?php

namespace App\Actions\Profile;

use App\Models\User;
use Illuminate\Support\Facades\Storage;

class UpdateProfileAction
{
    public function execute(User $user, array $data): User
    {
        if (isset($data['avatar']) && $data['avatar']) {
            if ($user->avatar) Storage::disk('public')->delete($user->avatar);
            $data['avatar'] = $data['avatar']->store('avatars', 'public');
        }

        $user->update($data);
        return $user->fresh();
    }
}
