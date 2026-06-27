<?php

namespace App\Listeners;

use App\Models\LoginLog;
use App\Models\DeviceLog;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Request;

class LogSuccessfulLogin
{
    public function handle(Login $event): void
    {
        $user = $event->user;
        $request = Request::instance();

        $userAgent = $request->userAgent() ?? '';
        $browser = $this->detectBrowser($userAgent);
        $os = $this->detectOs($userAgent);

        LoginLog::create([
            'user_id' => $user->id,
            'login_at' => now(),
            'ip_address' => $request->ip(),
            'browser' => $browser,
            'os' => $os,
            'location' => null,
        ]);

        DeviceLog::updateOrCreate(
            ['user_id' => $user->id, 'device_name' => $browser],
            [
                'device_type' => $this->detectDeviceType($userAgent),
                'device_name' => $browser,
                'browser' => $browser,
                'os' => $os,
                'last_active_at' => now(),
            ]
        );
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
