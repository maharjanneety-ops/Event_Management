<?php

namespace Database\Seeders;

use App\Models\LoginLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class LoginLogSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@events.com')->first();
        $organizer = User::where('email', 'organizer@events.com')->first();
        $user = User::where('email', 'user@events.com')->first();
        $sarah = User::where('email', 'sarah@example.com')->first();
        $marcus = User::where('email', 'marcus@example.com')->first();
        $emma = User::where('email', 'emma@example.com')->first();
        $james = User::where('email', 'james@example.com')->first();
        $sophie = User::where('email', 'sophie@example.com')->first();
        $ethan = User::where('email', 'ethan@example.com')->first();
        $lisa = User::where('email', 'lisa@example.com')->first();
        $david = User::where('email', 'david@example.com')->first();
        $priya = User::where('email', 'priya@example.com')->first();
        $alex = User::where('email', 'alex@example.com')->first();

        $loginLogs = [
            // Admins
            ['user_id' => $admin->id, 'login_at' => now()->subHours(2), 'logout_at' => null, 'ip_address' => '192.168.1.100', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'San Francisco, CA'],
            ['user_id' => $admin->id, 'login_at' => now()->subDays(1), 'logout_at' => now()->subDays(1)->addHours(8), 'ip_address' => '192.168.1.100', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'San Francisco, CA'],
            ['user_id' => $admin->id, 'login_at' => now()->subDays(2), 'logout_at' => null, 'ip_address' => '10.0.0.50', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'San Francisco, CA'],

            // Organizers
            ['user_id' => $organizer->id, 'login_at' => now()->subHours(3), 'logout_at' => null, 'ip_address' => '192.168.1.101', 'browser' => 'Chrome', 'os' => 'macOS', 'location' => 'New York, NY'],
            ['user_id' => $organizer->id, 'login_at' => now()->subDays(1)->addHours(9), 'logout_at' => now()->subDays(1)->addHours(18), 'ip_address' => '192.168.1.101', 'browser' => 'Chrome', 'os' => 'macOS', 'location' => 'New York, NY'],
            ['user_id' => $priya->id, 'login_at' => now()->subHours(6), 'logout_at' => null, 'ip_address' => '192.168.1.103', 'browser' => 'Safari', 'os' => 'macOS', 'location' => 'Chicago, IL'],
            ['user_id' => $priya->id, 'login_at' => now()->subDays(1), 'logout_at' => now()->subDays(1)->addHours(6), 'ip_address' => '192.168.1.103', 'browser' => 'Safari', 'os' => 'macOS', 'location' => 'Chicago, IL'],
            ['user_id' => $alex->id, 'login_at' => now()->subHours(8), 'logout_at' => null, 'ip_address' => '192.168.1.104', 'browser' => 'Edge', 'os' => 'Windows', 'location' => 'Nashville, TN'],

            // Users
            ['user_id' => $user->id, 'login_at' => now()->subHours(5), 'logout_at' => null, 'ip_address' => '192.168.1.102', 'browser' => 'Firefox', 'os' => 'Windows', 'location' => 'Austin, TX'],
            ['user_id' => $user->id, 'login_at' => now()->subDay(), 'logout_at' => now()->subDay()->addHours(4), 'ip_address' => '192.168.1.102', 'browser' => 'Firefox', 'os' => 'Windows', 'location' => 'Austin, TX'],
            ['user_id' => $sarah->id, 'login_at' => now()->subDay(), 'logout_at' => null, 'ip_address' => '192.168.1.105', 'browser' => 'Chrome', 'os' => 'macOS', 'location' => 'Seattle, WA'],
            ['user_id' => $marcus->id, 'login_at' => now()->subHours(12), 'logout_at' => null, 'ip_address' => '192.168.1.106', 'browser' => 'Safari', 'os' => 'iOS', 'location' => 'Los Angeles, CA'],
            ['user_id' => $emma->id, 'login_at' => now()->subHours(7), 'logout_at' => null, 'ip_address' => '192.168.1.107', 'browser' => 'Edge', 'os' => 'Windows', 'location' => 'Boston, MA'],
            ['user_id' => $james->id, 'login_at' => now()->subHours(4), 'logout_at' => null, 'ip_address' => '192.168.1.110', 'browser' => 'Chrome', 'os' => 'macOS', 'location' => 'San Francisco, CA'],
            ['user_id' => $sophie->id, 'login_at' => now()->subHours(6), 'logout_at' => null, 'ip_address' => '192.168.1.111', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'San Francisco, CA'],
            ['user_id' => $ethan->id, 'login_at' => now()->subHours(3), 'logout_at' => null, 'ip_address' => '192.168.1.112', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'Seattle, WA'],
            ['user_id' => $lisa->id, 'login_at' => now()->subHours(10), 'logout_at' => null, 'ip_address' => '192.168.1.113', 'browser' => 'Firefox', 'os' => 'macOS', 'location' => 'Portland, OR'],
            ['user_id' => $david->id, 'login_at' => now()->subHours(2), 'logout_at' => null, 'ip_address' => '192.168.1.114', 'browser' => 'Chrome', 'os' => 'Windows', 'location' => 'New York, NY'],
        ];

        foreach ($loginLogs as $data) {
            LoginLog::create($data);
        }
    }
}
