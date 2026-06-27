<?php

namespace App\Actions\Auth;

use App\Models\EmailVerification;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class SendEmailVerificationAction
{
    public function execute(User $user): void
    {
        $token = Str::random(64);

        EmailVerification::create([
            'user_id' => $user->id,
            'token' => $token,
            'expires_at' => now()->addHours(24),
        ]);

        try {
            Mail::send('emails.email-verification', ['user' => $user, 'token' => $token], function ($m) use ($user) {
                $m->to($user->email)->subject('Verify Your Email Address');
            });
        } catch (\Exception $e) {
            report($e);
        }
    }
}
