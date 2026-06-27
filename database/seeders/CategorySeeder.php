<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        Category::insert([
            ['name' => 'Conference', 'slug' => 'conference', 'description' => 'Professional conferences and summits', 'icon' => '🎤', 'color' => '#4f46e5', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Workshop', 'slug' => 'workshop', 'description' => 'Hands-on learning and training sessions', 'icon' => '🔧', 'color' => '#059669', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Meetup', 'slug' => 'meetup', 'description' => 'Casual gatherings and networking events', 'icon' => '🤝', 'color' => '#d97706', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Seminar', 'slug' => 'seminar', 'description' => 'Educational lectures and presentations', 'icon' => '📚', 'color' => '#7c3aed', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Webinar', 'slug' => 'webinar', 'description' => 'Online seminars and virtual events', 'icon' => '💻', 'color' => '#0891b2', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Networking', 'slug' => 'networking', 'description' => 'Professional networking and social events', 'icon' => '👥', 'color' => '#dc2626', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Concert', 'slug' => 'concert', 'description' => 'Live music performances and shows', 'icon' => '🎵', 'color' => '#db2777', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Exhibition', 'slug' => 'exhibition', 'description' => 'Art exhibits, trade shows, and expos', 'icon' => '🎨', 'color' => '#ca8a04', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Sports', 'slug' => 'sports', 'description' => 'Sporting events and competitions', 'icon' => '⚽', 'color' => '#16a34a', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Charity', 'slug' => 'charity', 'description' => 'Fundraising and community service events', 'icon' => '💝', 'color' => '#e11d48', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
