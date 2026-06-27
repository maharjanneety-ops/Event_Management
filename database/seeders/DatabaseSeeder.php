<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            CategorySeeder::class,
            UserSeeder::class,
            EventSeeder::class,
            RegistrationSeeder::class,
            ConversationSeeder::class,
            NotificationSeeder::class,
            ReviewSeeder::class,
            FavoriteSeeder::class,
            WaitlistSeeder::class,
            ActivityLogSeeder::class,
            LoginLogSeeder::class,
            DeviceLogSeeder::class,
        ]);
    }
}
