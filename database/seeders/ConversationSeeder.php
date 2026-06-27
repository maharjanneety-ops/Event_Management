<?php

namespace Database\Seeders;

use App\Models\Conversation;
use App\Models\Message;
use App\Models\User;
use Illuminate\Database\Seeder;

class ConversationSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'user@events.com')->first();
        $organizer = User::where('email', 'organizer@events.com')->first();
        $priya = User::where('email', 'priya@example.com')->first();
        $alex = User::where('email', 'alex@example.com')->first();
        $marcus = User::where('email', 'marcus@example.com')->first();
        $sarah = User::where('email', 'sarah@example.com')->first();
        $emma = User::where('email', 'emma@example.com')->first();
        $james = User::where('email', 'james@example.com')->first();
        $david = User::where('email', 'david@example.com')->first();
        $sophie = User::where('email', 'sophie@example.com')->first();
        $ethan = User::where('email', 'ethan@example.com')->first();

        // ── Conversation 1: React Masterclass Q&A ──
        $conv1 = Conversation::create(['subject' => 'Question about React Masterclass']);
        $conv1->users()->attach([$user->id, $organizer->id]);
        Message::create(['conversation_id' => $conv1->id, 'sender_id' => $user->id, 'content' => "Hi! I'm really interested in the React Masterclass workshop. I've been using React for about a year now — would this workshop be suitable for my level? Also, do I need to bring my own laptop?", 'created_at' => now()->subHours(48)]);
        Message::create(['conversation_id' => $conv1->id, 'sender_id' => $organizer->id, 'content' => "Hey there! Great to hear you're interested. The workshop covers intermediate to advanced topics, so a year of experience is perfect. Yes, please bring your own laptop with Node.js and VS Code installed. I'll send a setup guide a week before!", 'created_at' => now()->subHours(47), 'read_at' => now()->subHours(46)]);
        Message::create(['conversation_id' => $conv1->id, 'sender_id' => $user->id, 'content' => "Perfect, thanks for the quick response! I'll make sure to have everything set up. Looking forward to it! 🚀", 'created_at' => now()->subHours(46), 'read_at' => now()->subHours(45)]);

        // ── Conversation 2: Sponsorship ──
        $conv2 = Conversation::create(['subject' => 'Sponsorship Opportunity - TechConf 2026']);
        $conv2->users()->attach([$marcus->id, $organizer->id]);
        Message::create(['conversation_id' => $conv2->id, 'sender_id' => $marcus->id, 'content' => "Hi! My company would love to sponsor TechConf 2026. We're a cloud infrastructure provider and think our services would be a great fit for your audience. Could we discuss sponsorship tiers?", 'created_at' => now()->subHours(30)]);
        Message::create(['conversation_id' => $conv2->id, 'sender_id' => $organizer->id, 'content' => "That's fantastic! We'd love to have you as a sponsor. We have three tiers available: Gold ($10K), Silver ($5K), and Bronze ($2.5K). Gold gets you a keynote slot, booth space, and logo on all materials. Would you like me to send over the full prospectus?", 'created_at' => now()->subHours(28), 'read_at' => now()->subHours(24)]);

        // ── Conversation 3: UX Workshop Question ──
        $conv3 = Conversation::create(['subject' => 'UX Design Sprint - Prerequisites?']);
        $conv3->users()->attach([$sarah->id, $priya->id]);
        Message::create(['conversation_id' => $conv3->id, 'sender_id' => $sarah->id, 'content' => "Hi Priya! I'm a software engineer looking to learn more about UX design. Do I need any design experience to attend the UX Design Sprint workshop? I've never used Figma before.", 'created_at' => now()->subHours(24)]);
        Message::create(['conversation_id' => $conv3->id, 'sender_id' => $priya->id, 'content' => "Hi Sarah! No prior design experience needed at all — that's what the workshop is for! We'll start from the basics and cover Figma fundamentals on Day 1. You'll be prototyping like a pro by Day 2. I'll send a pre-work video to help you get familiar before the session. 😊", 'created_at' => now()->subHours(22), 'read_at' => now()->subHours(20)]);

        // ── Conversation 4: Data Science Summit ──
        $conv4 = Conversation::create(['subject' => 'Data Science Summit - Group Discount']);
        $conv4->users()->attach([$james->id, $organizer->id]);
        Message::create(['conversation_id' => $conv4->id, 'sender_id' => $james->id, 'content' => "Hello! I'd like to bring my team of 5 data scientists to the Data Science Summit. Do you offer group discounts for corporate teams?", 'created_at' => now()->subHours(20)]);
        Message::create(['conversation_id' => $conv4->id, 'sender_id' => $organizer->id, 'content' => "Great question! Yes, we offer 15% off for groups of 3-5 and 25% off for groups of 6+. I'll send you a promo code for the 15% discount. Looking forward to having your team there!", 'created_at' => now()->subHours(18), 'read_at' => now()->subHours(16)]);

        // ── Conversation 5: Startup Pitch ──
        $conv5 = Conversation::create(['subject' => 'Pitch Night - Application']);
        $conv5->users()->attach([$david->id, $priya->id]);
        Message::create(['conversation_id' => $conv5->id, 'sender_id' => $david->id, 'content' => "I'm a startup founder working on an AI-powered analytics platform. I'd love to pitch at the Startup Founders Mixer. What's the application process like?", 'created_at' => now()->subHours(15)]);
        Message::create(['conversation_id' => $conv5->id, 'sender_id' => $priya->id, 'content' => "Hi David! We'd love to have you pitch! Simply send us a 1-page deck and a 60-second video introducing your startup. We select 10 founders to pitch. Deadline is 2 weeks before the event. I'll send you the submission link!", 'created_at' => now()->subHours(13), 'read_at' => now()->subHours(12)]);

        // ── Conversation 6: Music Production ──
        $conv6 = Conversation::create(['subject' => 'Performing at Summer Music Festival']);
        $conv6->users()->attach([$emma->id, $alex->id]);
        Message::create(['conversation_id' => $conv6->id, 'sender_id' => $emma->id, 'content' => "Hi Alex! I'm part of an up-and-coming indie band and we'd love to perform at the Summer Music Festival. Are you still accepting artist applications?", 'created_at' => now()->subHours(10)]);
        Message::create(['conversation_id' => $conv6->id, 'sender_id' => $alex->id, 'content' => "Hey Emma! We're always looking for fresh talent! We still have slots open on the Rising Stars stage. Send me a link to your demo and we'll review it. Love to have you on board! 🎵", 'created_at' => now()->subHours(8), 'read_at' => now()->subHours(6)]);

        // ── Conversation 7: Python Bootcamp ──
        $conv7 = Conversation::create(['subject' => 'Python Bootcamp - Payment Plan']);
        $conv7->users()->attach([$ethan->id, $organizer->id]);
        Message::create(['conversation_id' => $conv7->id, 'sender_id' => $ethan->id, 'content' => "I'm a recent grad and really want to attend the Python for ML Bootcamp, but $599 is steep for me right now. Do you offer any payment plans or student discounts?", 'created_at' => now()->subHours(6)]);
        Message::create(['conversation_id' => $conv7->id, 'sender_id' => $organizer->id, 'content' => "Totally understand! We offer a 3-month payment plan (3 x $200) and a 20% student discount. Since you're a recent grad, I can apply the student discount. That brings it to $479. I'll send you the discount code!", 'created_at' => now()->subHours(4), 'read_at' => now()->subHours(2)]);
        Message::create(['conversation_id' => $conv7->id, 'sender_id' => $ethan->id, 'content' => "That's amazing, thank you so much! The student discount makes it much more doable. I'll register right away! 🙌", 'created_at' => now()->subHours(2), 'read_at' => now()->subHours(1)]);

        // ── Conversation 8: Food Drive Volunteer ──
        $conv8 = Conversation::create(['subject' => 'Volunteer Group for Food Drive']);
        $conv8->users()->attach([$sophie->id, $priya->id]);
        Message::create(['conversation_id' => $conv8->id, 'sender_id' => $sophie->id, 'content' => "Hi! I'd like to bring a group of 15 volunteers from my company to help at the Community Food Drive. Is that okay, or do you need us to register individually?", 'created_at' => now()->subHours(5)]);
        Message::create(['conversation_id' => $conv8->id, 'sender_id' => $priya->id, 'content' => "That's wonderful! Group registrations are absolutely welcome. I'll add a group registration option for you — just have one person register and mention the group size in the notes. We'll make sure to have tasks ready for 15 people! Thank you for supporting the cause! 💝", 'created_at' => now()->subHours(3), 'read_at' => now()->subHours(1)]);
    }
}
