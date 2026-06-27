<?php

namespace Database\Seeders;

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class ActivityLogSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@events.com')->first();
        $organizer = User::where('email', 'organizer@events.com')->first();
        $user = User::where('email', 'user@events.com')->first();
        $priya = User::where('email', 'priya@example.com')->first();
        $alex = User::where('email', 'alex@example.com')->first();
        $sarah = User::where('email', 'sarah@example.com')->first();
        $marcus = User::where('email', 'marcus@example.com')->first();
        $emma = User::where('email', 'emma@example.com')->first();
        $james = User::where('email', 'james@example.com')->first();
        $sophie = User::where('email', 'sophie@example.com')->first();

        $activities = [
            // Auth
            ['user_id' => $admin->id, 'action' => 'login', 'description' => 'Admin logged into the system', 'ip_address' => '192.168.1.100', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subHours(2)],
            ['user_id' => $organizer->id, 'action' => 'login', 'description' => 'Organizer logged into the system', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subHours(3)],
            ['user_id' => $user->id, 'action' => 'login', 'description' => 'User logged into the system', 'ip_address' => '192.168.1.102', 'user_agent' => 'Firefox/121 on Windows', 'created_at' => now()->subHours(5)],
            ['user_id' => $sarah->id, 'action' => 'register', 'description' => 'Sarah Chen created a new account', 'ip_address' => '192.168.1.105', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(14)],
            ['user_id' => $james->id, 'action' => 'register', 'description' => 'James Thompson created a new account', 'ip_address' => '192.168.1.110', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(7)],

            // Event creation
            ['user_id' => $organizer->id, 'action' => 'create_event', 'description' => 'Created TechConf 2026: The Future of AI', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(10)],
            ['user_id' => $organizer->id, 'action' => 'create_event', 'description' => 'Created Data Science & Analytics Summit 2026', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(8)],
            ['user_id' => $organizer->id, 'action' => 'create_event', 'description' => 'Created Leadership in the Age of AI seminar', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(6)],
            ['user_id' => $priya->id, 'action' => 'create_event', 'description' => 'Created UX Design Sprint: From Idea to Prototype', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subDays(8)],
            ['user_id' => $priya->id, 'action' => 'create_event', 'description' => 'Created Women in Tech Networking Night', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subDays(7)],
            ['user_id' => $priya->id, 'action' => 'create_event', 'description' => 'Created Community Food Drive & Volunteer Day', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subDays(5)],
            ['user_id' => $alex->id, 'action' => 'create_event', 'description' => 'Created Summer Music Festival 2026', 'ip_address' => '192.168.1.104', 'user_agent' => 'Edge/120 on Windows', 'created_at' => now()->subDays(15)],
            ['user_id' => $alex->id, 'action' => 'create_event', 'description' => 'Created Bay Area Basketball Tournament', 'ip_address' => '192.168.1.104', 'user_agent' => 'Edge/120 on Windows', 'created_at' => now()->subDays(4)],

            // Event updates
            ['user_id' => $organizer->id, 'action' => 'update_event', 'description' => 'Updated React Masterclass workshop details and price', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(3)],
            ['user_id' => $organizer->id, 'action' => 'update_event', 'description' => 'Increased max attendees for DevOps Meetup from 50 to 80', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(2)],
            ['user_id' => $priya->id, 'action' => 'update_event', 'description' => 'Updated UX Design Sprint venue and schedule', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subDays(1)],

            // Registrations
            ['user_id' => $user->id, 'action' => 'register', 'description' => 'Registered for TechConf 2026', 'ip_address' => '192.168.1.102', 'user_agent' => 'Firefox/121 on Windows', 'created_at' => now()->subDays(5)],
            ['user_id' => $sarah->id, 'action' => 'register', 'description' => 'Registered for React Masterclass workshop', 'ip_address' => '192.168.1.105', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(2)],
            ['user_id' => $marcus->id, 'action' => 'register', 'description' => 'Registered for DevOps & Cloud-Native Meetup', 'ip_address' => '192.168.1.106', 'user_agent' => 'Safari/17 on iOS', 'created_at' => now()->subDays(3)],
            ['user_id' => $emma->id, 'action' => 'register', 'description' => 'Registered for Startup Weekend', 'ip_address' => '192.168.1.107', 'user_agent' => 'Edge/120 on Windows', 'created_at' => now()->subDays(2)],
            ['user_id' => $james->id, 'action' => 'register', 'description' => 'Registered for Data Science & Analytics Summit', 'ip_address' => '192.168.1.110', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subDays(3)],
            ['user_id' => $sophie->id, 'action' => 'register', 'description' => 'Registered for TechConf 2026', 'ip_address' => '192.168.1.111', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subDays(3)],
            ['user_id' => $user->id, 'action' => 'register', 'description' => 'Cancelled registration for Summer Music Festival', 'ip_address' => '192.168.1.102', 'user_agent' => 'Firefox/121 on Windows', 'created_at' => now()->subDays(8)],

            // Messaging
            ['user_id' => $organizer->id, 'action' => 'send_message', 'description' => 'Replied to user about React Masterclass', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subHours(47)],
            ['user_id' => $organizer->id, 'action' => 'send_message', 'description' => 'Replied to James about group discount for Data Science Summit', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subHours(18)],
            ['user_id' => $organizer->id, 'action' => 'send_message', 'description' => 'Sent student discount info to Ethan for Python Bootcamp', 'ip_address' => '192.168.1.101', 'user_agent' => 'Chrome/120 on macOS', 'created_at' => now()->subHours(4)],
            ['user_id' => $priya->id, 'action' => 'send_message', 'description' => 'Replied to Sarah about UX Design Sprint prerequisites', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subHours(22)],
            ['user_id' => $priya->id, 'action' => 'send_message', 'description' => 'Replied to David about startup pitch application', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subHours(13)],
            ['user_id' => $priya->id, 'action' => 'send_message', 'description' => 'Replied to Sophie about group volunteering for Food Drive', 'ip_address' => '192.168.1.103', 'user_agent' => 'Safari/17 on macOS', 'created_at' => now()->subHours(3)],
            ['user_id' => $alex->id, 'action' => 'send_message', 'description' => 'Replied to Emma about performing at Summer Music Festival', 'ip_address' => '192.168.1.104', 'user_agent' => 'Edge/120 on Windows', 'created_at' => now()->subHours(8)],

            // Admin actions
            ['user_id' => $admin->id, 'action' => 'update_user', 'description' => 'Activated user account for Sarah Chen', 'ip_address' => '192.168.1.100', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subDays(7)],
            ['user_id' => $admin->id, 'action' => 'update_user', 'description' => 'Activated user account for Marcus Johnson', 'ip_address' => '192.168.1.100', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subDays(6)],
            ['user_id' => $admin->id, 'action' => 'update_category', 'description' => 'Updated category colors and icons', 'ip_address' => '192.168.1.100', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subDays(4)],
            ['user_id' => $admin->id, 'action' => 'view_reports', 'description' => 'Viewed platform analytics report', 'ip_address' => '192.168.1.100', 'user_agent' => 'Chrome/120 on Windows', 'created_at' => now()->subHours(1)],
        ];

        foreach ($activities as $data) {
            ActivityLog::create($data);
        }
    }
}
