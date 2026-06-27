# Domain Docs Layout

The domain model for the Event Management System.

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| User | Person who registers on the platform |
| Organizer | User with organizer role who creates events |
| Admin | User with admin/super_admin role who manages the system |
| Event | An activity published by an organizer with date, venue, category |
| Registration | A user's booking for an event |
| Category | Classification tag for events (e.g., Conference, Workshop) |
| OTP | One-time password for login verification |
| Onboarding | User state machine: pending_verification → email_verified → completed |
| Notification | System notification for a user |
| Conversation | Thread of messages between users |
| Activity Log | Audit trail of user actions |

## Bounded Contexts

1. **Auth** — Registration, email verification, login, OTP, logout
2. **Profile** — User profile and settings management
3. **Event** — Event CRUD, search, registration
4. **Notification** — System notifications
5. **Message** — User-to-user messaging
6. **Log** — Activity, login, and device audit logs

## Architecture

Route → Controller → Action class → Model → Form Request → API Resource
