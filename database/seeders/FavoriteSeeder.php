<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\Favorite;
use App\Models\User;
use Illuminate\Database\Seeder;

class FavoriteSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $events = Event::all();

        $favorites = [
            ['email' => 'user@events.com', 'event_indices' => [0, 4, 9, 15]],
            ['email' => 'sarah@example.com', 'event_indices' => [1, 6, 10]],
            ['email' => 'marcus@example.com', 'event_indices' => [0, 2, 5, 11]],
            ['email' => 'emma@example.com', 'event_indices' => [4, 7, 12]],
            ['email' => 'james@example.com', 'event_indices' => [0, 1, 10, 13]],
            ['email' => 'lisa@example.com', 'event_indices' => [6, 10, 11]],
            ['email' => 'tom@example.com', 'event_indices' => [4, 7, 15]],
            ['email' => 'rachel@example.com', 'event_indices' => [6, 9]],
            ['email' => 'chris@example.com', 'event_indices' => [1, 2, 12, 13]],
            ['email' => 'sophie@example.com', 'event_indices' => [0, 14]],
        ];

        foreach ($favorites as $fav) {
            $user = $users->where('email', $fav['email'])->first();
            if ($user) {
                foreach ($fav['event_indices'] as $idx) {
                    $event = $events->skip($idx)->first();
                    if ($event) {
                        Favorite::firstOrCreate([
                            'user_id' => $user->id,
                            'event_id' => $event->id,
                        ]);
                    }
                }
            }
        }
    }
}
