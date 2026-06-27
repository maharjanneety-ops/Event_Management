<?php

namespace App\Actions\Auth;

use App\Models\LoginLog;
use App\Models\OtpVerification;
use App\Models\DeviceLog;
use Illuminate\Validation\ValidationException;

class VerifyOtpAction
{
    public function execute(string $email, string $otp): ?string
    {
        $verifications = OtpVerification::whereHas('user', fn ($q) => $q->where('email', $email))
            ->whereNull('verified_at')
            ->where('expires_at', '>', now())
            ->get();

        $matched = $verifications->first(fn ($v) => password_verify($otp, $v->otp));

        if (!$matched) {
            throw ValidationException::withMessages(['otp' => 'Invalid or expired OTP.']);
        }

        $matched->update(['verified_at' => now()]);

        $user = $matched->user;
        $user->update(['onboarding_status' => 'completed']);

        $token = $user->createToken('auth-token')->plainTextToken;

        // Log the login since Sanctum token creation doesn't dispatch the Login event
        $request = request();
        if ($request) {
            $ua = $request->userAgent() ?? '';
            $browser = $this->detectBrowser($ua);
            $os = $this->detectOs($ua);

            LoginLog::create([
                'user_id' => $user->id,
                'login_at' => now(),
                'ip_address' => $request->ip(),
                'browser' => $browser,
                'os' => $os,
            ]);

            DeviceLog::updateOrCreate(
                ['user_id' => $user->id, 'device_name' => $browser],
                [
                    'device_type' => $this->detectDeviceType($ua),
                    'browser' => $browser,
                    'os' => $os,
                    'last_active_at' => now(),
                ]
            );
        }

        return $token;
    }

    private function detectBrowser(string $ua): string
    {
        if (str_contains($ua, 'Firefox')) return 'Firefox';
        if (str_contains($ua, 'Chrome')) return 'Chrome';
        if (str_contains($ua, 'Safari')) return 'Safari';
        if (str_contains($ua, 'Edge')) return 'Edge';
        return 'Unknown';
    }

    private function detectOs(string $ua): string
    {
        if (str_contains($ua, 'Windows')) return 'Windows';
        if (str_contains($ua, 'Mac')) return 'macOS';
        if (str_contains($ua, 'Linux')) return 'Linux';
        if (str_contains($ua, 'Android')) return 'Android';
        if (str_contains($ua, 'iOS')) return 'iOS';
        return 'Unknown';
    }

    private function detectDeviceType(string $ua): string
    {
        if (str_contains($ua, 'Mobile') || str_contains($ua, 'Android')) return 'mobile';
        if (str_contains($ua, 'Tablet')) return 'tablet';
        return 'desktop';
    }
}
