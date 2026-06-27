<?php

namespace Database\Seeders;

use App\Models\Notification;
use App\Models\User;
use Illuminate\Database\Seeder;

class NotificationSeeder extends Seeder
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
        $james = User::where('email', 'james@example.com')->first();
        $sophie = User::where('email', 'sophie@example.com')->first();
        $chris = User::where('email', 'chris@example.com')->first();

        $notifications = [
            // ── Organizer notifications ──
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Regular User registered for TechConf 2026: The Future of AI', 'created_at' => now()->subDays(5), 'read_at' => now()->subDays(4)],
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Sarah Chen registered for React Masterclass: Build Production Apps', 'created_at' => now()->subDays(2), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'message', 'title' => 'New Message', 'message' => 'Regular User sent a message about React Masterclass', 'created_at' => now()->subHours(48), 'read_at' => now()->subHours(47)],
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Marcus Johnson registered for DevOps & Cloud-Native Meetup', 'created_at' => now()->subDays(3), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Regular User registered for Data Science & Analytics Summit 2026', 'created_at' => now()->subDays(2), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'Sold Out Alert', 'message' => 'Python for Machine Learning: Bootcamp is now fully booked!', 'created_at' => now()->subHours(12), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'system', 'title' => 'Event Milestone', 'message' => 'Leadership in the Age of AI has reached 50% capacity!', 'created_at' => now()->subHours(6), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'registration', 'title' => 'Group Registration', 'message' => 'James Thompson registered for Data Science Summit with team of 5', 'created_at' => now()->subHours(18), 'read_at' => null],
            ['user_id' => $organizer->id, 'type' => 'message', 'title' => 'New Message', 'message' => 'Ethan Brown asked about student discounts for Python Bootcamp', 'created_at' => now()->subHours(4), 'read_at' => null],

            // ── Regular user notifications ──
            ['user_id' => $user->id, 'type' => 'message', 'title' => 'New Message', 'message' => 'Organizer User replied to your question about React Masterclass', 'created_at' => now()->subHours(47), 'read_at' => now()->subHours(46)],
            ['user_id' => $user->id, 'type' => 'registration', 'title' => 'Registration Confirmed', 'message' => 'You are registered for DevOps & Cloud-Native Meetup', 'created_at' => now()->subDay(), 'read_at' => null],

            // ── Priya (organizer) notifications ──
            ['user_id' => $priya->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Marcus Johnson registered for UX Design Sprint: From Idea to Prototype', 'created_at' => now()->subDay(), 'read_at' => null],
            ['user_id' => $priya->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Marcus Johnson registered for Startup Founders Mixer & Pitch Night', 'created_at' => now()->subDays(3), 'read_at' => null],
            ['user_id' => $priya->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Emma Wilson registered for Community Food Drive & Volunteer Day', 'created_at' => now()->subDay(), 'read_at' => null],
            ['user_id' => $priya->id, 'type' => 'message', 'title' => 'New Message', 'message' => 'Sarah Chen asked about UX Design Sprint prerequisites', 'created_at' => now()->subHours(22), 'read_at' => null],
            ['user_id' => $priya->id, 'type' => 'message', 'title' => 'New Message', 'message' => 'David Kim applied to pitch at Startup Founders Mixer', 'created_at' => now()->subHours(13), 'read_at' => now()->subHours(12)],
            ['user_id' => $priya->id, 'type' => 'registration', 'title' => 'Group Volunteer Registration', 'message' => 'Sophie Williams registered a group of 15 for Community Food Drive', 'created_at' => now()->subHours(3), 'read_at' => null],

            // ── Alex (organizer) notifications ──
            ['user_id' => $alex->id, 'type' => 'registration', 'title' => 'Cancellation', 'message' => 'Regular User cancelled registration for Summer Music Festival 2026', 'created_at' => now()->subDays(8), 'read_at' => null],
            ['user_id' => $alex->id, 'type' => 'registration', 'title' => 'New Registration', 'message' => 'Emma Wilson registered for Bay Area Basketball Tournament', 'created_at' => now()->subDay(), 'read_at' => null],
            ['user_id' => $alex->id, 'type' => 'message', 'title' => 'Artist Application', 'message' => 'Emma Wilson inquired about performing at Summer Music Festival', 'created_at' => now()->subHours(8), 'read_at' => null],

            // ── Sarah notifications ──
            ['user_id' => $sarah->id, 'type' => 'message', 'title' => 'Reply Received', 'message' => 'Priya Patel replied to your question about UX Design Sprint', 'created_at' => now()->subHours(20), 'read_at' => now()->subHours(19)],

            // ── Marcus notifications ──
            ['user_id' => $marcus->id, 'type' => 'message', 'title' => 'Sponsorship Update', 'message' => 'Organizer User replied about TechConf 2026 sponsorship', 'created_at' => now()->subHours(24), 'read_at' => now()->subHours(23)],

            // ── Admin notifications ──
            ['user_id' => $admin->id, 'type' => 'system', 'title' => 'New User Milestone', 'message' => 'Platform has reached 20+ registered users!', 'created_at' => now()->subHours(2), 'read_at' => null],
            ['user_id' => $admin->id, 'type' => 'system', 'title' => 'Event Growth', 'message' => 'Total events on platform: 18. Total registrations: 80+', 'created_at' => now()->subHours(1), 'read_at' => null],
        ];

        foreach ($notifications as $data) {
            Notification::create($data);
        }
    }
}
