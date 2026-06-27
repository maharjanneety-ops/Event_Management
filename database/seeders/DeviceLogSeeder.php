<?php

namespace Database\Seeders;

use App\Models\DeviceLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class DeviceLogSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::all();

        $deviceLogs = [
            // Admin devices
            ['user_id' => $users->where('email', 'admin@events.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Work PC', 'browser' => 'Chrome', 'os' => 'Windows', 'last_active_at' => now()->subMinutes(30)],
            ['user_id' => $users->where('email', 'admin@events.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'iPhone 16 Pro', 'browser' => 'Safari', 'os' => 'iOS', 'last_active_at' => now()->subHours(5)],

            // Organizer devices
            ['user_id' => $users->where('email', 'organizer@events.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'MacBook Pro', 'browser' => 'Chrome', 'os' => 'macOS', 'last_active_at' => now()->subHours(1)],
            ['user_id' => $users->where('email', 'organizer@events.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'iPad Air', 'browser' => 'Safari', 'os' => 'iOS', 'last_active_at' => now()->subHours(8)],

            // Regular users
            ['user_id' => $users->where('email', 'user@events.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Gaming PC', 'browser' => 'Firefox', 'os' => 'Windows', 'last_active_at' => now()->subHours(3)],
            ['user_id' => $users->where('email', 'user@events.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'Pixel 9', 'browser' => 'Chrome', 'os' => 'Android', 'last_active_at' => now()->subHours(6)],
            ['user_id' => $users->where('email', 'sarah@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'MacBook Air', 'browser' => 'Chrome', 'os' => 'macOS', 'last_active_at' => now()->subHours(2)],
            ['user_id' => $users->where('email', 'sarah@example.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'Safari', 'browser' => 'Safari', 'os' => 'iOS', 'last_active_at' => now()->subHours(6)],
            ['user_id' => $users->where('email', 'marcus@example.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'Galaxy S25', 'browser' => 'Chrome', 'os' => 'Android', 'last_active_at' => now()->subHours(12)],
            ['user_id' => $users->where('email', 'emma@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Surface Laptop', 'browser' => 'Edge', 'os' => 'Windows', 'last_active_at' => now()->subHours(4)],

            // Priya (organizer)
            ['user_id' => $users->where('email', 'priya@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'iMac', 'browser' => 'Safari', 'os' => 'macOS', 'last_active_at' => now()->subHours(6)],
            ['user_id' => $users->where('email', 'priya@example.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'iPhone 16', 'browser' => 'Safari', 'os' => 'iOS', 'last_active_at' => now()->subHours(3)],

            // Alex (organizer)
            ['user_id' => $users->where('email', 'alex@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Custom PC', 'browser' => 'Edge', 'os' => 'Windows', 'last_active_at' => now()->subHours(8)],

            // New batch users
            ['user_id' => $users->where('email', 'james@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'MacBook Pro 16', 'browser' => 'Chrome', 'os' => 'macOS', 'last_active_at' => now()->subHours(4)],
            ['user_id' => $users->where('email', 'lisa@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'ThinkPad X1', 'browser' => 'Firefox', 'os' => 'Windows', 'last_active_at' => now()->subHours(10)],
            ['user_id' => $users->where('email', 'david@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Dell XPS 15', 'browser' => 'Chrome', 'os' => 'Windows', 'last_active_at' => now()->subHours(2)],
            ['user_id' => $users->where('email', 'sophie@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'HP Spectre', 'browser' => 'Chrome', 'os' => 'Windows', 'last_active_at' => now()->subHours(6)],
            ['user_id' => $users->where('email', 'ethan@example.com')->first()->id, 'device_type' => 'mobile', 'device_name' => 'OnePlus 13', 'browser' => 'Chrome', 'os' => 'Android', 'last_active_at' => now()->subHours(3)],
            ['user_id' => $users->where('email', 'ava@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'MacBook Air', 'browser' => 'Safari', 'os' => 'macOS', 'last_active_at' => now()->subHours(5)],
            ['user_id' => $users->where('email', 'noah@example.com')->first()->id, 'device_type' => 'desktop', 'device_name' => 'Custom PC', 'browser' => 'Chrome', 'os' => 'Windows', 'last_active_at' => now()->subHours(7)],
        ];

        foreach ($deviceLogs as $data) {
            DeviceLog::create($data);
        }
    }
}
