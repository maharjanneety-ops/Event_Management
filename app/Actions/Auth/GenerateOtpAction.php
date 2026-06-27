<?php

namespace App\Actions\Auth;

use App\Models\OtpVerification;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class GenerateOtpAction
{
    public function execute(User $user): void
    {
        OtpVerification::where('user_id', $user->id)
            ->whereNull('verified_at')
            ->update(['expires_at' => now()]);

        $otp = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        OtpVerification::create([
            'user_id' => $user->id,
            'otp' => bcrypt($otp),
            'type' => 'login',
            'expires_at' => now()->addMinutes(5),
        ]);

        // Log OTP for development (check storage/logs/laravel.log)
        Log::info("OTP for {$user->email}: {$otp}");

        try {
            Mail::send('emails.otp', ['user' => $user, 'otp' => $otp], function ($m) use ($user) {
                $m->to($user->email)->subject('Your Login OTP');
            });
        } catch (\Exception $e) {
            Log::warning("Failed to send OTP email to {$user->email}: " . $e->getMessage());
            report($e);
        }
    }
}
