# Event Management System

Monorepo: Laravel 12 backend + React SPA frontend (Vite) + MySQL.

## Structure
```
/
├── app/            # Laravel app (models, controllers, actions, etc.)
├── config/         # Laravel config
├── database/       # Migrations, factories, seeders
├── frontend/       # React SPA
├── resources/      # Blade views, email templates
├── routes/         # API routes
├── docs/agents/    # Agent configuration docs
└── AGENTS.md       # This file
```

## Frontend
- `cd frontend && npm run dev` — starts Vite on port 5173/5174
- Mock mode by default (`VITE_USE_MOCK=true` in frontend/.env)
- Test accounts: admin@events.com, organizer@events.com, user@events.com (any password)

## Backend
- Laravel 12 with Sanctum, MySQL
- `php artisan serve` (requires PHP 8.2+ and Composer dependencies)

## Skills
This repo uses opencode skills for structured workflows. Skills are defined in `.agents/skills/`.
