<?php

namespace App\Actions\Settings;

use App\Models\User;

class UpdateSettingsAction
{
    public function execute(User $user, array $data): User
    {
        $preferences = array_merge($user->preferences ?? [], $data);
        $user->update(['preferences' => $preferences]);
        return $user->fresh();
    }
}
