<?php

namespace App\Actions\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class LoginAction
{
    public function execute(string $email, string $password): User
    {
        $user = User::where('email', $email)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            throw ValidationException::withMessages(['email' => 'The provided credentials are incorrect.']);
        }

        if ($user->status !== 'active') {
            throw ValidationException::withMessages(['email' => 'Your account has been suspended.']);
        }

        app(GenerateOtpAction::class)->execute($user);

        return $user;
    }
}
