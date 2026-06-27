<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $events = Event::all();

        $reviews = [
            ['email' => 'user@events.com', 'event_idx' => 0, 'rating' => 5, 'review' => 'Absolutely incredible conference! The speakers were world-class and the networking opportunities were amazing.'],
            ['email' => 'sarah@example.com', 'event_idx' => 0, 'rating' => 4, 'review' => 'Great event overall. Would have liked more hands-on workshops but the keynotes were very insightful.'],
            ['email' => 'marcus@example.com', 'event_idx' => 0, 'rating' => 5, 'review' => 'Best tech conference I have attended this year. The AI track was particularly impressive.'],
            ['email' => 'james@example.com', 'event_idx' => 0, 'rating' => 4, 'review' => 'Well organized with excellent content. The venue was fantastic too.'],
            ['email' => 'user@events.com', 'event_idx' => 1, 'rating' => 5, 'review' => 'The React workshop was hands-on and practical. Learned so much in one day!'],
            ['email' => 'chris@example.com', 'event_idx' => 1, 'rating' => 5, 'review' => 'Perfect for developers looking to level up their React skills. The instructor was amazing.'],
            ['email' => 'james@example.com', 'event_idx' => 1, 'rating' => 4, 'review' => 'Very well structured workshop. Would recommend to anyone starting with React.'],
            ['email' => 'sarah@example.com', 'event_idx' => 2, 'rating' => 3, 'review' => 'Interesting topics but the pacing was a bit slow in the afternoon session.'],
            ['email' => 'marcus@example.com', 'event_idx' => 3, 'rating' => 5, 'review' => 'The UX design workshop completely changed how I approach user research. Highly recommended!'],
            ['email' => 'emma@example.com', 'event_idx' => 4, 'rating' => 5, 'review' => 'A fabulous music festival! The lineup was incredible and the atmosphere was electric.'],
            ['email' => 'tom@example.com', 'event_idx' => 4, 'rating' => 4, 'review' => 'Great music and even better vibes. The sound system could have been better though.'],
            ['email' => 'rachel@example.com', 'event_idx' => 6, 'rating' => 5, 'review' => 'Stunning photography exhibition! Every piece told a unique story.'],
            ['email' => 'tom@example.com', 'event_idx' => 6, 'rating' => 4, 'review' => 'Beautiful collection of photographs. The artist talk at the end was a nice touch.'],
            ['email' => 'nina@example.com', 'event_idx' => 8, 'rating' => 5, 'review' => 'The yoga retreat was exactly what I needed. Peaceful, rejuvenating, and well-organized.'],
            ['email' => 'ava@example.com', 'event_idx' => 8, 'rating' => 4, 'review' => 'Beautiful setting and great yoga sessions. The food was amazing too!'],
            ['email' => 'james@example.com', 'event_idx' => 10, 'rating' => 5, 'review' => 'Data Science Summit was incredibly informative. The workshops on ML pipelines were top-notch.'],
            ['email' => 'lisa@example.com', 'event_idx' => 10, 'rating' => 4, 'review' => 'Great lineup of speakers. Would have liked more time for Q&A sessions.'],
            ['email' => 'david@example.com', 'event_idx' => 11, 'rating' => 5, 'review' => 'Met some amazing co-founders at the mixer. The networking format was perfect.'],
            ['email' => 'lisa@example.com', 'event_idx' => 11, 'rating' => 4, 'review' => 'Excellent networking event. Great venue and good mix of people.'],
            ['email' => 'chris@example.com', 'event_idx' => 13, 'rating' => 5, 'review' => 'The Python bootcamp was intense but incredibly rewarding. Built real projects from day one.'],
            ['email' => 'james@example.com', 'event_idx' => 13, 'rating' => 4, 'review' => 'Comprehensive bootcamp covering all the essentials. Great for career changers.'],
            ['email' => 'user@events.com', 'event_idx' => 14, 'rating' => 5, 'review' => 'The food drive was heartwarming. Great community initiative by the organizers!'],
            ['email' => 'sophie@example.com', 'event_idx' => 14, 'rating' => 4, 'review' => 'Wonderful volunteering experience. Made a real difference in the community.'],
            ['email' => 'nina@example.com', 'event_idx' => 14, 'rating' => 5, 'review' => 'So rewarding to give back to the community. Well organized and impactful.'],
        ];

        foreach ($reviews as $r) {
            $user = $users->where('email', $r['email'])->first();
            $event = $events->skip($r['event_idx'])->first();
            if ($user && $event) {
                Review::firstOrCreate(
                    ['event_id' => $event->id, 'user_id' => $user->id],
                    ['rating' => $r['rating'], 'review' => $r['review']]
                );
            }
        }
    }
}
