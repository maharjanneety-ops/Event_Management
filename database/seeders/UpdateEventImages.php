<?php

namespace Database\Seeders;

use App\Models\Event;
use Illuminate\Database\Seeder;

class UpdateEventImages extends Seeder
{
    public function run(): void
    {
        $eventImages = [
            'TechConf 2026: The Future of AI'                     => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
            'React Masterclass: Build Production Apps'            => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
            'DevOps & Cloud-Native Meetup'                        => 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop',
            'UX Design Sprint: From Idea to Prototype'            => 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=400&fit=crop',
            'Summer Music Festival 2026'                          => 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=400&fit=crop',
            'Women in Tech Networking Night'                      => 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=400&fit=crop',
            'ArtTech Expo: Where Creativity Meets Code'           => 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&h=400&fit=crop',
            'Introduction to Kubernetes: Zero to Hero'            => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
            '5K Charity Run for Education'                        => 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=800&h=400&fit=crop',
            'Cybersecurity Best Practices for 2026'               => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop',
            'Data Science & Analytics Summit 2026'                => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
            'Startup Founders Mixer & Pitch Night'                => 'https://images.unsplash.com/photo-1559136555-9303bae8b8d4?w=800&h=400&fit=crop',
            'Bay Area Basketball Tournament'                      => 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=400&fit=crop',
            'Python for Machine Learning: Bootcamp'               => 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop',
            'Remote Team Management: Best Practices'              => 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&h=400&fit=crop',
            'Vintage Car Show & Classic Auto Auction'             => 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=400&fit=crop',
            'Leadership in the Age of AI'                         => 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
            'Community Food Drive & Volunteer Day'                => 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=400&fit=crop',
        ];

        foreach ($eventImages as $title => $url) {
            Event::where('title', $title)->update(['cover_image' => $url]);
        }

        $this->command->info('Updated ' . count($eventImages) . ' event cover images');
    }
}
