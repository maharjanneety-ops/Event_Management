<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@events.com',
            'role' => 'super_admin',
            'onboarding_status' => 'completed',
            'email_verified_at' => now(),
            'phone' => '+1-555-0100',
            'bio' => 'Platform administrator with full access to all features.',
            'location' => 'San Francisco, CA',
            'timezone' => 'America/Los_Angeles',
        ]);

        User::factory()->create([
            'name' => 'Organizer User',
            'email' => 'organizer@events.com',
            'role' => 'organizer',
            'onboarding_status' => 'completed',
            'email_verified_at' => now(),
            'phone' => '+1-555-0101',
            'bio' => 'Professional event organizer specializing in tech conferences and workshops.',
            'location' => 'New York, NY',
            'timezone' => 'America/New_York',
        ]);

        User::factory()->create([
            'name' => 'Regular User',
            'email' => 'user@events.com',
            'role' => 'user',
            'onboarding_status' => 'completed',
            'email_verified_at' => now(),
            'phone' => '+1-555-0102',
            'bio' => 'Enthusiastic attendee who loves tech events and networking.',
            'location' => 'Austin, TX',
            'timezone' => 'America/Chicago',
        ]);

        // Additional demo users
        User::factory()->create([
            'name' => 'Sarah Chen',
            'email' => 'sarah@example.com',
            'role' => 'user',
            'phone' => '+1-555-0103',
            'bio' => 'Software engineer and conference enthusiast.',
            'location' => 'Seattle, WA',
        ]);

        User::factory()->create([
            'name' => 'Marcus Johnson',
            'email' => 'marcus@example.com',
            'role' => 'user',
            'bio' => 'Designer who loves creative workshops and meetups.',
            'location' => 'Los Angeles, CA',
        ]);

        User::factory()->create([
            'name' => 'Priya Patel',
            'email' => 'priya@example.com',
            'role' => 'organizer',
            'bio' => 'Workshop facilitator and community builder.',
            'location' => 'Chicago, IL',
        ]);

        User::factory()->create([
            'name' => 'Alex Rivera',
            'email' => 'alex@example.com',
            'role' => 'organizer',
            'bio' => 'Music event producer and talent scout.',
            'location' => 'Nashville, TN',
        ]);

        User::factory()->create([
            'name' => 'Emma Wilson',
            'email' => 'emma@example.com',
            'role' => 'user',
            'bio' => 'Marketing professional attending networking events.',
            'location' => 'Boston, MA',
        ]);

        // Additional dummy users for richer registration data
        User::factory()->create([
            'name' => 'James Thompson',
            'email' => 'james@example.com',
            'role' => 'user',
            'phone' => '+1-555-0104',
            'bio' => 'Data scientist and AI conference regular.',
            'location' => 'San Francisco, CA',
        ]);

        User::factory()->create([
            'name' => 'Lisa Martinez',
            'email' => 'lisa@example.com',
            'role' => 'user',
            'phone' => '+1-555-0105',
            'bio' => 'UX researcher passionate about design events.',
            'location' => 'Portland, OR',
        ]);

        User::factory()->create([
            'name' => 'David Kim',
            'email' => 'david@example.com',
            'role' => 'user',
            'phone' => '+1-555-0106',
            'bio' => 'Startup founder attending networking and pitch events.',
            'location' => 'New York, NY',
        ]);

        User::factory()->create([
            'name' => 'Rachel Green',
            'email' => 'rachel@example.com',
            'role' => 'user',
            'phone' => '+1-555-0107',
            'bio' => 'Photographer and art exhibition lover.',
            'location' => 'Chicago, IL',
        ]);

        User::factory()->create([
            'name' => 'Tom Baker',
            'email' => 'tom@example.com',
            'role' => 'user',
            'phone' => '+1-555-0108',
            'bio' => 'Music enthusiast attending concerts and festivals.',
            'location' => 'Nashville, TN',
        ]);

        User::factory()->create([
            'name' => 'Nina Patel',
            'email' => 'nina@example.com',
            'role' => 'user',
            'phone' => '+1-555-0109',
            'bio' => 'Yoga instructor and wellness event organizer.',
            'location' => 'Denver, CO',
        ]);

        User::factory()->create([
            'name' => 'Chris Lee',
            'email' => 'chris@example.com',
            'role' => 'user',
            'phone' => '+1-555-0110',
            'bio' => 'Software developer attending coding bootcamps and workshops.',
            'location' => 'Austin, TX',
        ]);

        // === Batch 2: More dummy users ===
        User::factory()->create([
            'name' => 'Sophie Williams',
            'email' => 'sophie@example.com',
            'role' => 'user',
            'phone' => '+1-555-0111',
            'bio' => 'Product manager who loves tech conferences and networking events.',
            'location' => 'San Francisco, CA',
        ]);

        User::factory()->create([
            'name' => 'Ethan Brown',
            'email' => 'ethan@example.com',
            'role' => 'user',
            'phone' => '+1-555-0112',
            'bio' => 'Recent CS grad exploring the tech scene.',
            'location' => 'Seattle, WA',
        ]);

        User::factory()->create([
            'name' => 'Olivia Davis',
            'email' => 'olivia@example.com',
            'role' => 'user',
            'phone' => '+1-555-0113',
            'bio' => 'Freelance graphic designer attending creative workshops.',
            'location' => 'Portland, OR',
        ]);

        User::factory()->create([
            'name' => 'Liam Wilson',
            'email' => 'liam@example.com',
            'role' => 'user',
            'phone' => '+1-555-0114',
            'bio' => 'Music producer scouting for talent and networking.',
            'location' => 'Los Angeles, CA',
        ]);

        User::factory()->create([
            'name' => 'Ava Taylor',
            'email' => 'ava@example.com',
            'role' => 'user',
            'phone' => '+1-555-0115',
            'bio' => 'Yoga and wellness enthusiast attending retreats.',
            'location' => 'Denver, CO',
        ]);

        User::factory()->create([
            'name' => 'Noah Anderson',
            'email' => 'noah@example.com',
            'role' => 'user',
            'phone' => '+1-555-0116',
            'bio' => 'Home chef and cooking class regular.',
            'location' => 'Chicago, IL',
        ]);

        User::factory()->create([
            'name' => 'Mia Thomas',
            'email' => 'mia@example.com',
            'role' => 'user',
            'phone' => '+1-555-0117',
            'bio' => 'Art enthusiast visiting galleries and exhibitions.',
            'location' => 'New York, NY',
        ]);

        User::factory()->create([
            'name' => 'Lucas Jackson',
            'email' => 'lucas@example.com',
            'role' => 'user',
            'phone' => '+1-555-0118',
            'bio' => 'Sports fan attending tournaments and live events.',
            'location' => 'Boston, MA',
        ]);
    }
}
