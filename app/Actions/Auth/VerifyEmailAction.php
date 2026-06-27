<?php

namespace App\Actions\Auth;

use App\Models\EmailVerification;
use Illuminate\Validation\ValidationException;

class VerifyEmailAction
{
    public function execute(string $token): void
    {
        $verification = EmailVerification::where('token', $token)
            ->whereNull('verified_at')
            ->where('expires_at', '>', now())
            ->first();

        if (!$verification) {
            throw ValidationException::withMessages(['token' => 'Invalid or expired verification token.']);
        }

        $verification->update(['verified_at' => now()]);
        $verification->user->update([
            'email_verified_at' => now(),
            'onboarding_status' => 'email_verified',
        ]);
    }
}
