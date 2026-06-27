<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Database\Seeder;

class RegistrationSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'user@events.com')->first();
        $sarah = User::where('email', 'sarah@example.com')->first();
        $marcus = User::where('email', 'marcus@example.com')->first();
        $emma = User::where('email', 'emma@example.com')->first();

        // New dummy users
        $james = User::where('email', 'james@example.com')->first();
        $lisa = User::where('email', 'lisa@example.com')->first();
        $david = User::where('email', 'david@example.com')->first();
        $rachel = User::where('email', 'rachel@example.com')->first();
        $tom = User::where('email', 'tom@example.com')->first();
        $nina = User::where('email', 'nina@example.com')->first();
        $chris = User::where('email', 'chris@example.com')->first();

        $events = Event::all();

        // === Original user registrations ===
        $this->register($user, $events[0], 'confirmed', now()->subDays(5));
        $this->register($user, $events[1], 'confirmed', now()->subDays(3));
        $this->register($user, $events[2], 'confirmed', now()->subDays(1));
        $this->register($user, $events[7], 'confirmed', now()->subDays(2));
        $this->register($sarah, $events[0], 'confirmed', now()->subDays(4));
        $this->register($sarah, $events[1], 'confirmed', now()->subDays(2));
        $this->register($sarah, $events[5], 'confirmed', now()->subDays(1));
        $this->register($marcus, $events[0], 'confirmed', now()->subDays(6));
        $this->register($marcus, $events[2], 'confirmed', now()->subDays(3));
        $this->register($marcus, $events[3], 'confirmed', now()->subDays(1));
        $this->register($emma, $events[5], 'confirmed', now()->subDays(2));
        $this->register($emma, $events[0], 'confirmed', now()->subDays(7));
        $this->register($emma, $events[7], 'confirmed', now()->subDays(1));

        // Cancelled registration
        $this->register($user, $events[4], 'cancelled', now()->subDays(10), now()->subDays(8));

        // === New event registrations ===
        $this->register($user, $events[10], 'confirmed', now()->subDays(2));
        $this->register($sarah, $events[10], 'confirmed', now()->subDays(1));
        $this->register($marcus, $events[11], 'confirmed', now()->subDays(3));
        $this->register($emma, $events[12], 'confirmed', now()->subDays(1));
        $this->register($user, $events[13], 'confirmed', now()->subDays(4));
        $this->register($sarah, $events[14], 'confirmed', now()->subDays(1));
        $this->register($marcus, $events[16], 'confirmed', now()->subDays(2));
        $this->register($emma, $events[17], 'confirmed', now()->subDays(1));
        $this->register($user, $events[11], 'confirmed', now()->subDays(3));
        $this->register($sarah, $events[13], 'confirmed', now()->subDays(2));
        $this->register($marcus, $events[10], 'confirmed', now()->subDays(2));
        $this->register($emma, $events[11], 'confirmed', now()->subDays(1));

        // === New dummy user registrations ===
        // TechConf 2026 gets more attendees
        $this->register($james, $events[0], 'confirmed', now()->subDays(3));
        $this->register($lisa, $events[0], 'confirmed', now()->subDays(2));
        $this->register($david, $events[0], 'confirmed', now()->subDays(1));
        $this->register($chris, $events[0], 'confirmed', now()->subDays(4));

        // AI Workshop 2026
        $this->register($james, $events[1], 'confirmed', now()->subDays(2));
        $this->register($chris, $events[1], 'confirmed', now()->subDays(1));

        // DevOps Summit
        $this->register($james, $events[2], 'confirmed', now()->subDays(2));
        $this->register($chris, $events[2], 'confirmed', now()->subDays(3));

        // Startup Weekend
        $this->register($david, $events[5], 'confirmed', now()->subDays(3));
        $this->register($lisa, $events[5], 'confirmed', now()->subDays(5));

        // Photography Exhibition
        $this->register($rachel, $events[6], 'confirmed', now()->subDays(4));
        $this->register($tom, $events[6], 'confirmed', now()->subDays(3));

        // Music Festival
        $this->register($tom, $events[7], 'confirmed', now()->subDays(2));
        $this->register($rachel, $events[7], 'confirmed', now()->subDays(1));

        // Yoga Retreat
        $this->register($nina, $events[8], 'confirmed', now()->subDays(3));

        // Data Science Summit
        $this->register($james, $events[10], 'confirmed', now()->subDays(3));
        $this->register($lisa, $events[10], 'confirmed', now()->subDays(2));

        // Startup Founders Mixer
        $this->register($david, $events[11], 'confirmed', now()->subDays(1));
        $this->register($lisa, $events[11], 'confirmed', now()->subDays(2));

        // Basketball Tournament
        $this->register($chris, $events[12], 'confirmed', now()->subDays(2));
        $this->register($tom, $events[12], 'confirmed', now()->subDays(1));

        // Python Bootcamp
        $this->register($chris, $events[13], 'confirmed', now()->subDays(1));
        $this->register($james, $events[13], 'confirmed', now()->subDays(2));

        // Vintage Car Show
        $this->register($tom, $events[15], 'confirmed', now()->subDays(2));
        $this->register($rachel, $events[15], 'confirmed', now()->subDays(1));

        // Food Drive
        $this->register($nina, $events[17], 'confirmed', now()->subDays(2));
        $this->register($user, $events[17], 'confirmed', now()->subDays(1));

        // === Batch 2: New dummy user registrations ===
        $sophie = User::where('email', 'sophie@example.com')->first();
        $ethan = User::where('email', 'ethan@example.com')->first();
        $olivia = User::where('email', 'olivia@example.com')->first();
        $liam = User::where('email', 'liam@example.com')->first();
        $ava = User::where('email', 'ava@example.com')->first();
        $noah = User::where('email', 'noah@example.com')->first();
        $mia = User::where('email', 'mia@example.com')->first();
        $lucas = User::where('email', 'lucas@example.com')->first();

        // TechConf 2026
        $this->register($sophie, $events[0], 'confirmed', now()->subDays(3));
        $this->register($ethan, $events[0], 'confirmed', now()->subDays(5));
        $this->register($olivia, $events[0], 'confirmed', now()->subDays(2));

        // AI Workshop 2026
        $this->register($sophie, $events[1], 'confirmed', now()->subDays(4));
        $this->register($ethan, $events[1], 'confirmed', now()->subDays(1));

        // UX Design Conference
        $this->register($olivia, $events[3], 'confirmed', now()->subDays(2));

        // React Bootcamp
        $this->register($ethan, $events[4], 'confirmed', now()->subDays(3));
        $this->register($chris, $events[4], 'confirmed', now()->subDays(2));

        // Startup Weekend
        $this->register($sophie, $events[5], 'confirmed', now()->subDays(2));

        // Photography Exhibition
        $this->register($mia, $events[6], 'confirmed', now()->subDays(3));

        // Music Festival
        $this->register($liam, $events[7], 'confirmed', now()->subDays(4));
        $this->register($mia, $events[7], 'confirmed', now()->subDays(1));
        $this->register($ava, $events[7], 'confirmed', now()->subDays(3));

        // Yoga Retreat
        $this->register($ava, $events[8], 'confirmed', now()->subDays(5));
        $this->register($olivia, $events[8], 'confirmed', now()->subDays(1));

        // Cooking Masterclass
        $this->register($noah, $events[9], 'confirmed', now()->subDays(2));

        // Data Science Summit
        $this->register($sophie, $events[10], 'confirmed', now()->subDays(1));
        $this->register($ethan, $events[10], 'confirmed', now()->subDays(3));

        // Startup Founders Mixer
        $this->register($sophie, $events[11], 'confirmed', now()->subDays(2));
        $this->register($david, $events[11], 'confirmed', now()->subDays(1));

        // Basketball Tournament
        $this->register($lucas, $events[12], 'confirmed', now()->subDays(3));
        $this->register($noah, $events[12], 'confirmed', now()->subDays(1));

        // Python Bootcamp
        $this->register($ethan, $events[13], 'confirmed', now()->subDays(2));

        // Remote Team Management
        $this->register($sophie, $events[14], 'confirmed', now()->subDays(1));

        // Vintage Car Show
        $this->register($lucas, $events[15], 'confirmed', now()->subDays(2));

        // Leadership in AI
        $this->register($sophie, $events[16], 'confirmed', now()->subDays(3));
        $this->register($david, $events[16], 'confirmed', now()->subDays(1));

        // Food Drive
        $this->register($ava, $events[17], 'confirmed', now()->subDays(1));
        $this->register($noah, $events[17], 'confirmed', now()->subDays(3));
        $this->register($mia, $events[17], 'confirmed', now()->subDays(2));

        // === Update registered_count on events ===
        foreach ($events as $event) {
            $count = Registration::where('event_id', $event->id)->where('status', 'confirmed')->count();
            if ($count > 0) {
                $event->update(['registered_count' => $count]);
            }
        }
    }

    private function register(User $user, Event $event, string $status, $registeredAt, $cancelledAt = null): void
    {
        Registration::firstOrCreate(
            ['user_id' => $user->id, 'event_id' => $event->id],
            [
                'status' => $status,
                'registered_at' => $registeredAt,
                'cancelled_at' => $cancelledAt,
            ]
        );
    }
}
