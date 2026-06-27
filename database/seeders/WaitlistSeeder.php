<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\WaitlistEntry;
use App\Models\User;
use Illuminate\Database\Seeder;

class WaitlistSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $events = Event::all();

        // Add some waitlist entries
        $entries = [
            ['email' => 'ethan@example.com', 'event_idx' => 12],
            ['email' => 'olivia@example.com', 'event_idx' => 12],
            ['email' => 'liam@example.com', 'event_idx' => 12],
            ['email' => 'ava@example.com', 'event_idx' => 5],
            ['email' => 'noah@example.com', 'event_idx' => 5],
        ];

        foreach ($entries as $entry) {
            $user = $users->where('email', $entry['email'])->first();
            $event = $events->skip($entry['event_idx'])->first();
            if ($user && $event) {
                WaitlistEntry::firstOrCreate(
                    ['event_id' => $event->id, 'user_id' => $user->id],
                    ['status' => 'waiting']
                );
            }
        }
    }
}
