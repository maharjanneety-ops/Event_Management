# PRD + Phased Implementation Plan: Event Management System

**Version:** 2.0
**Stack:** Laravel 13 + React 18 (`resources/js/`) + MySQL + Tailwind v4 + shadcn/ui + Sanctum

---

## 1. Overview

A multi-role event management platform where **organizers** create and manage events, **users** browse and register, and **super_admins** oversee everything. The frontend is a React SPA served directly from Laravel (`resources/js/`), connected via Sanctum SPA authentication.

---

## 2. User Roles & Permissions

| Role | Capabilities |
|------|-------------|
| **super_admin** | Full access: manage users, events, categories, view all logs & reports |
| **organizer** | Create/edit/delete own events, view attendees, manage own messages |
| **user** | Browse events, register, manage profile, send messages to organizers |

---

## 3. Auth Flow

```
Register → Email Verification → Login → OTP (email) → Dashboard
```

- **Register**: name, email, password → creates user with `onboarding_status: pending_verification`
- **Verify Email**: link sent via Resend, marks `email_verified_at`, status → `email_verified`
- **Login**: email + password → sends 6-digit OTP (hashed, 5-min expiry) to email
- **Verify OTP**: user enters OTP → returns Sanctum token, status → `completed`
- **Logout**: invalidates token
- **Password Reset**: forgot password flow via email
- **Rate limiting**: OTP requests limited, login attempts throttled

---

## 4. API Architecture

```
Route → Controller → Action → Model → FormRequest → Resource
```

- Each controller method delegates to a single Action class
- Form Requests handle validation & authorization
- API Resources standardize JSON responses
- All responses wrapped in consistent envelope: `{ data, message }` or `{ data, meta }`

---

## 5. Non-Functional Requirements

- Responsive design (mobile-first via Tailwind/shadcn)
- Page load < 2s (Laravel Vite cache, eager loading)
- All API errors return consistent JSON
- Sanitize HTML output (no XSS)
- Rate limiting on auth endpoints
- Password hashed with bcrypt
- OTP hashed, 5-min expiry, invalidated on new request
- Email templates: pure HTML Blade (no inline JS)

---

## 6. Out of Scope (v1)

- Real-time WebSockets (polling-based refresh)
- Payment processing (stripe/paypal)
- Multi-language / i18n
- Calendar/ICS export
- Third-party OAuth (Google, GitHub login)
- Mobile apps

---

# Phased Implementation Plan

---

## Phase 1: Foundation — Auth & User System

**Goal:** Users can register, verify email, log in via OTP, and land on a role-based dashboard.

### Backend (API)

| Task | Files | Details |
|------|-------|---------|
| 1.1 Extend User model | `app/Models/User.php` | Add `role` (enum: super_admin/organizer/user), `avatar`, `phone`, `bio`, `location`, `timezone`, `onboarding_status` (enum: pending_verification/email_verified/completed), `status` (enum: active/suspended/banned) |
| 1.2 Create auth migrations | `database/migrations/` | `create_email_verifications_table`, `create_otp_verifications_table` |
| 1.3 Register Action | `app/Actions/Auth/RegisterAction.php` | Validate, create user, send verification email, return user |
| 1.4 Send Email Verification Action | `app/Actions/Auth/SendEmailVerificationAction.php` | Generate token, store, send Blade email via Resend |
| 1.5 Verify Email Action | `app/Actions/Auth/VerifyEmailAction.php` | Match token, mark email_verified_at, update status |
| 1.6 Login Action | `app/Actions/Auth/LoginAction.php` | Validate credentials, check email_verified, generate & send hashed OTP |
| 1.7 Generate OTP Action | `app/Actions/Auth/GenerateOtpAction.php` | Create hashed OTP, invalidate old ones, send email |
| 1.8 Verify OTP Action | `app/Actions/Auth/VerifyOtpAction.php` | Verify hash + expiry, issue Sanctum token, mark onboarding complete |
| 1.9 Logout Action | `app/Actions/Auth/LogoutAction.php` | Revoke current Sanctum token |
| 1.10 Auth Form Requests | `app/Http/Requests/Auth/` | RegisterRequest, LoginRequest, VerifyEmailRequest, VerifyOtpRequest |
| 1.11 Auth Resources | `app/Http/Resources/` | UserResource, AuthResource |
| 1.12 AuthController | `app/Http/Controllers/Api/AuthController.php` | Wire all auth actions to routes |
| 1.13 Routes | `routes/api.php` | `POST /api/auth/register`, `/login`, `/verify-email`, `/verify-otp`, `/resend-verification`, `/resend-otp`, `/logout`; `GET /api/auth/user` |
| 1.14 Email templates | `resources/views/emails/` | `otp.blade.php`, `email-verification.blade.php`, `welcome.blade.php` |
| 1.15 Seeder | `database/seeders/DatabaseSeeder.php` | Seed test users: admin@events.com (super_admin), organizer@events.com (organizer), user@events.com (user) |

### Frontend (React SPA)

| Task | Files | Details |
|------|-------|---------|
| 1.16 Bootstrap React app | `resources/js/app.jsx` | Set up React Router, AuthContext, axios instance, protected route wrappers |
| 1.17 AuthContext | `resources/js/contexts/AuthContext.jsx` | State: user, token, loading. Methods: login, register, verifyEmail, verifyOtp, logout, resendOtp, resendVerification. Store token in localStorage. |
| 1.18 Page layouts | `resources/js/layouts/` | PublicLayout (header/footer), AuthLayout (centered card), DashboardLayout (sidebar + topbar) |
| 1.19 Register page | `resources/js/pages/auth/Register.jsx` | Form: name, email, password, confirm password. Calls register → redirects to verify-email |
| 1.20 Verify Email page | `resources/js/pages/auth/VerifyEmail.jsx` | Reads token from URL, calls verifyEmail, shows success/error, link to login |
| 1.21 Login page | `resources/js/pages/auth/Login.jsx` | Form: email, password. Calls login → redirects to `/verify-otp?email=xxx` |
| 1.22 Verify OTP page | `resources/js/pages/auth/VerifyOTP.jsx` | 6-digit input, calls verifyOtp, stores token → redirects to dashboard |
| 1.23 Forgot/Reset Password pages | `resources/js/pages/auth/` | ForgotPassword (email form), ResetPassword (token + new password form) |
| 1.24 Dashboard page | `resources/js/pages/Dashboard.jsx` | Role-based redirect: super_admin → admin dashboard, organizer → organizer dashboard, user → user dashboard |
| 1.25 API service | `resources/js/services/api.js` | Axios instance with base URL, Bearer token interceptor, 401 redirect |

### Database
- `users` extended columns
- `email_verifications`, `otp_verifications` tables

### Definition of Done
- [ ] `php artisan migrate` runs without error
- [ ] Register → receives email with verification link
- [ ] Click verification link → email verified
- [ ] Login → receives email with OTP
- [ ] Enter correct OTP → receives Sanctum token
- [ ] Enter wrong/expired OTP → error message
- [ ] Logout → token revoked
- [ ] Frontend: full register → verify → login → OTP → dashboard flow works
- [ ] Protected routes redirect to login when unauthenticated

### Effort: ~3-4 days

---

## Phase 2: Profile & Settings

**Goal:** Users can view/edit their profile and configure app settings.

### Backend

| Task | Details |
|------|---------|
| 2.1 Profile Action | `app/Actions/Profile/UpdateProfileAction.php` — validate & update user fields |
| 2.2 Settings Action | `app/Actions/Settings/UpdateSettingsAction.php` — store JSON preferences on user model |
| 2.3 ProfileRequest | `app/Http/Requests/Profile/UpdateProfileRequest.php` |
| 2.4 SettingsRequest | `app/Http/Requests/Settings/UpdateSettingsRequest.php` |
| 2.5 ProfileResource | `app/Http/Resources/ProfileResource.php` |
| 2.6 SettingsController | `app/Http/Controllers/Api/SettingsController.php` |
| 2.7 Routes | `GET/PUT /api/profile`, `GET/PUT /api/settings` |

### Frontend

| Task | Details |
|------|---------|
| 2.8 Profile page | Form: avatar (file upload), name, email (readonly), phone, bio, location, timezone |
| 2.9 Settings page | Tabs/form: notification preferences (email/push toggles), theme selection, language |

### Database
- No new tables. Store preferences as JSON column on `users`.

### Definition of Done
- [ ] Profile update saves and reflects immediately
- [ ] Settings persist across sessions
- [ ] Frontend form validation works

### Effort: ~1 day

---

## Phase 3: Event Management

**Goal:** Organizers can create/manage events; users can browse, search, and view event details.

### Backend

| Task | Details |
|------|---------|
| 3.1 Category migration | `create_categories_table`: name, slug, description, icon, color, is_active |
| 3.2 Event migration | `create_events_table`: title, slug, description, category_id (FK), venue_name, venue_address, venue_city, venue_country, start_datetime, end_datetime, timezone, max_attendees, status (draft/published/cancelled/completed), cover_image, is_featured, price, organizer_id (FK users) |
| 3.3 Category Model | `app/Models/Category.php` |
| 3.4 Event Model | `app/Models/Event.php` — belongsTo Category, belongsTo User (organizer) |
| 3.5 Category CRUD Actions | `app/Actions/Category/`: IndexAction, ShowAction, CreateAction, UpdateAction, DeleteAction |
| 3.6 Event CRUD Actions | `app/Actions/Event/`: CreateAction, UpdateAction, DeleteAction, ListAction, ShowAction, SearchAction |
| 3.7 Event Form Requests | `app/Http/Requests/Event/`: StoreEventRequest, UpdateEventRequest |
| 3.8 Event/Category Resources | `EventResource.php`, `CategoryResource.php` |
| 3.9 EventController | `app/Http/Controllers/Api/EventController.php` — 7 methods |
| 3.10 CategoryController | `app/Http/Controllers/Api/CategoryController.php` — 5 methods |
| 3.11 Routes | Event CRUD, Category CRUD, `GET /api/events/search` |
| 3.12 Seeder | Seed 8-10 categories |

### Frontend

| Task | Details |
|------|---------|
| 3.13 MyEvents page | Organizer: list own events, status badges, CRUD buttons |
| 3.14 CreateEvent page | Organizer: form (title, desc, category, venue, dates, capacity, cover, price) |
| 3.15 EditEvent page | Organizer: pre-populated form, update action |
| 3.16 BrowseEvents page | Public: search bar, category/date filters, event cards grid, pagination |
| 3.17 EventDetails page | Public: full event info, register button, organizer info |
| 3.18 Admin Categories page | Super_admin: CRUD table for categories |

### Database
- `categories`, `events` tables

### Definition of Done
- [ ] Organizer creates event → appears in MyEvents
- [ ] Event published → visible on BrowseEvents
- [ ] Search/filter returns correct results
- [ ] Public users can view event details
- [ ] Admin can CRUD categories

### Effort: ~3-4 days

---

## Phase 4: Registrations & Notifications

**Goal:** Users can register for events; system sends notifications.

### Backend

| Task | Details |
|------|---------|
| 4.1 Registration migration | `create_registrations_table`: user_id, event_id, status (confirmed/cancelled/attended), ticket_qr, registered_at, cancelled_at. Unique: [user_id, event_id] |
| 4.2 Registration Model | `app/Models/Registration.php` — belongsTo User, belongsTo Event |
| 4.3 RegisterForEvent Action | `app/Actions/Event/RegisterForEventAction.php` — check capacity, check duplicate, create, increment registered_count |
| 4.4 CancelRegistration Action | `app/Actions/Event/CancelRegistrationAction.php` |
| 4.5 Attendees Action | `app/Actions/Event/ListAttendeesAction.php` — paginated attendee list for an event |
| 4.6 RegistrationRequest | `app/Http/Requests/Event/RegisterEventRequest.php` |
| 4.7 Notification migration | `create_notifications_table`: user_id, type, title, message, data (JSON), read_at |
| 4.8 Notification Model | `app/Models/Notification.php` — belongsTo User |
| 4.9 Notification Actions | `app/Actions/Notification/`: ListNotificationsAction, MarkAsReadAction, MarkAllAsReadAction |
| 4.10 NotificationController | `app/Http/Controllers/Api/NotificationController.php` |
| 4.11 Routes | `POST /api/events/register`, `POST /api/events/cancel`, `GET /api/events/{id}/attendees`, `GET /api/notifications`, `POST /api/notifications/read` |

### Frontend

| Task | Details |
|------|---------|
| 4.12 MyRegistrations page | User: list of registered events, status, cancel button |
| 4.13 Attendees page | Organizer: table of attendees per event, ticket QR codes |
| 4.14 Register button on EventDetails | Calls register API, shows confirmation/toast |
| 4.15 Notifications dropdown | In dashboard header: icon + badge + dropdown list |
| 4.16 Mark as read | Click notification → mark read, update badge |

### Database
- `registrations`, `notifications` tables

### Definition of Done
- [ ] User registers for event → registration appears in MyRegistrations
- [ ] Duplicate registration blocked
- [ ] Capacity check enforced
- [ ] Organizer sees attendee list
- [ ] Cancellation works on both sides
- [ ] Notifications appear and mark as read

### Effort: ~2-3 days

---

## Phase 5: Messaging

**Goal:** Users can message organizers; organizers can reply.

### Backend

| Task | Details |
|------|---------|
| 5.1 Conversations migration | `create_conversations_table`: subject. `create_conversation_user_table`: conversation_id, user_id |
| 5.2 Messages migration | `create_messages_table`: conversation_id, sender_id, content, read_at |
| 5.3 Conversation Model | `app/Models/Conversation.php` — belongsToMany User, hasMany Message |
| 5.4 Message Model | `app/Models/Message.php` — belongsTo Conversation, belongsTo User (sender) |
| 5.5 Conversation Actions | `app/Actions/Message/`: CreateConversationAction, ListConversationsAction, ShowConversationAction |
| 5.6 Message Actions | `app/Actions/Message/`: SendMessageAction, ListMessagesAction |
| 5.7 Form Requests | `app/Http/Requests/Message/`: StoreConversationRequest, StoreMessageRequest |
| 5.8 Resources | `ConversationResource.php`, `MessageResource.php` |
| 5.9 MessageController | `app/Http/Controllers/Api/MessageController.php` |
| 5.10 Routes | `GET/POST /api/conversations`, `GET /api/conversations/{id}`, `GET/POST /api/messages` |

### Frontend

| Task | Details |
|------|---------|
| 5.11 Messages page | Sidebar: conversation list. Main: message thread. Input box to send. |
| 5.12 Start conversation button | On EventDetails page (to message organizer) |
| 5.13 Unread indicators | Bold conversations with unread messages |

### Database
- `conversations`, `conversation_user`, `messages` tables

### Definition of Done
- [ ] User starts conversation with organizer
- [ ] Organizer sees and replies to conversation
- [ ] Messages display in thread order
- [ ] Read/unread state works

### Effort: ~2 days

---

## Phase 6: Governance — Admin Dashboard, Reports & Logging

**Goal:** Super_admins have full visibility and control; all actions are audited.

### Backend

| Task | Details |
|------|---------|
| 6.1 Activity Log migration | `create_activity_logs_table`: user_id, action, description, ip_address, user_agent |
| 6.2 Login Log migration | `create_login_logs_table`: user_id, login_at, logout_at, ip_address, browser, os, location |
| 6.3 Device Log migration | `create_device_logs_table`: user_id, device_type, device_name, browser, os, last_active_at |
| 6.4 Log Models | `ActivityLog.php`, `LoginLog.php`, `DeviceLog.php` |
| 6.5 Activity Logger middleware | `app/Http/Middleware/LogActivity.php` — logs key actions to activity_logs |
| 6.6 Login Log Listener | Log user agent, IP, location on login |
| 6.7 Log Controllers | ActivityLogController, LoginLogController, DeviceLogController — index only |
| 6.8 Admin Controllers | `AdminUserController.php` (list users, suspend/activate), `AdminEventController.php` (list all events, manage), `ReportController.php` |
| 6.9 Routes | `GET /api/admin/users`, `GET /api/admin/events`, `GET /api/admin/reports/*`, `GET /api/activity-logs`, `GET /api/login-logs`, `GET /api/device-logs` |

### Frontend

| Task | Details |
|------|---------|
| 6.10 Admin Users page | Table: all users with role, status, registered date. Actions: suspend/activate. |
| 6.11 Admin Events page | Table: all events across all organizers. Filter by status. |
| 6.12 Reports page | Cards: total users, events, registrations. Charts: registrations over time, events by category. Export CSV button. |
| 6.13 Activity Logs page | Filterable table: user, action, description, timestamp |
| 6.14 Login Logs page | Table: user, login time, IP, browser, OS, location |
| 6.15 Device Logs page | Table: user, device type, browser, OS, last active |

### Database
- `activity_logs`, `login_logs`, `device_logs` tables

### Definition of Done
- [ ] Super_admin sees all users and can suspend/activate
- [ ] Super_admin sees all events
- [ ] Reports show correct aggregate stats
- [ ] Activity logs capture key user actions
- [ ] Login logs record every login attempt
- [ ] Frontend charts render correctly

### Effort: ~2-3 days

---

## 7. Summary Timeline

| Phase | Description | Est. Days | Cumulative |
|-------|-------------|-----------|------------|
| 1 | Foundation — Auth & User System | 4 | 4 |
| 2 | Profile & Settings | 1 | 5 |
| 3 | Event Management | 4 | 9 |
| 4 | Registrations & Notifications | 3 | 12 |
| 5 | Messaging | 2 | 14 |
| 6 | Governance — Admin, Reports, Logging | 3 | 17 |

**Total estimate: ~17 working days** for a full-stack developer comfortable with Laravel + React.

---

## 8. Database Schema — All Tables by Phase

| Phase | Table | Key columns |
|-------|-------|------------|
| 1 | users | name, email, password, role (enum), avatar, phone, bio, location, timezone, onboarding_status (enum), status (enum), email_verified_at, preferences (JSON) |
| 1 | email_verifications | user_id (FK), token, expires_at, verified_at |
| 1 | otp_verifications | user_id (FK), otp (hashed), type, expires_at, verified_at |
| (existing) | password_reset_tokens | (unchanged) |
| (existing) | personal_access_tokens | (unchanged Sanctum) |
| 3 | categories | name, slug, description, icon, color, is_active |
| 3 | events | title, slug, description, category_id (FK), venue_name, venue_address, venue_city, venue_country, start_datetime, end_datetime, timezone, max_attendees, status (enum), cover_image, is_featured, price, organizer_id (FK) |
| 4 | registrations | user_id (FK), event_id (FK), status (enum), ticket_qr, registered_at, cancelled_at |
| 4 | notifications | user_id (FK), type, title, message, data (JSON), read_at |
| 5 | conversations | subject |
| 5 | conversation_user | conversation_id (FK), user_id (FK) |
| 5 | messages | conversation_id (FK), sender_id (FK), content, read_at |
| 6 | activity_logs | user_id (FK), action, description, ip_address, user_agent |
| 6 | login_logs | user_id (FK), login_at, logout_at, ip_address, browser, os, location |
| 6 | device_logs | user_id (FK), device_type, device_name, browser, os, last_active_at |

---

## 9. API Endpoints — All ~35

| Phase | Method | Endpoint | Auth | Role |
|-------|--------|----------|------|------|
| 1 | POST | `/api/auth/register` | Guest | — |
| 1 | POST | `/api/auth/login` | Guest | — |
| 1 | POST | `/api/auth/verify-email` | Guest | — |
| 1 | POST | `/api/auth/resend-verification` | Guest | — |
| 1 | POST | `/api/auth/verify-otp` | Guest | — |
| 1 | POST | `/api/auth/resend-otp` | Guest | — |
| 1 | GET | `/api/auth/user` | Sanctum | All |
| 1 | POST | `/api/auth/logout` | Sanctum | All |
| 1 | POST | `/api/auth/forgot-password` | Guest | — |
| 1 | POST | `/api/auth/reset-password` | Guest | — |
| 2 | GET | `/api/profile` | Sanctum | All |
| 2 | PUT | `/api/profile` | Sanctum | All |
| 2 | GET | `/api/settings` | Sanctum | All |
| 2 | PUT | `/api/settings` | Sanctum | All |
| 3 | GET | `/api/categories` | Sanctum | All |
| 3 | POST | `/api/categories` | Sanctum | super_admin |
| 3 | GET | `/api/categories/{id}` | Sanctum | All |
| 3 | PUT | `/api/categories/{id}` | Sanctum | super_admin |
| 3 | DELETE | `/api/categories/{id}` | Sanctum | super_admin |
| 3 | GET | `/api/events` | Sanctum | organizer (own) |
| 3 | POST | `/api/events` | Sanctum | organizer |
| 3 | GET | `/api/events/{id}` | Sanctum | All |
| 3 | PUT | `/api/events/{id}` | Sanctum | organizer (own) |
| 3 | DELETE | `/api/events/{id}` | Sanctum | organizer (own) |
| 3 | GET | `/api/events/search` | Public | — |
| 3 | GET | `/api/events/all` | Public | — |
| 4 | POST | `/api/events/register` | Sanctum | user |
| 4 | POST | `/api/events/cancel` | Sanctum | user |
| 4 | GET | `/api/events/{id}/attendees` | Sanctum | organizer (own) |
| 4 | GET | `/api/notifications` | Sanctum | All |
| 4 | POST | `/api/notifications/read` | Sanctum | All |
| 4 | POST | `/api/notifications/read-all` | Sanctum | All |
| 5 | GET | `/api/conversations` | Sanctum | All |
| 5 | POST | `/api/conversations` | Sanctum | All |
| 5 | GET | `/api/conversations/{id}` | Sanctum | participant |
| 5 | GET | `/api/messages` | Sanctum | participant |
| 5 | POST | `/api/messages` | Sanctum | participant |
| 6 | GET | `/api/admin/users` | Sanctum | super_admin |
| 6 | PUT | `/api/admin/users/{id}` | Sanctum | super_admin |
| 6 | GET | `/api/admin/events` | Sanctum | super_admin |
| 6 | GET | `/api/admin/reports/*` | Sanctum | super_admin |
| 6 | GET | `/api/activity-logs` | Sanctum | super_admin |
| 6 | GET | `/api/login-logs` | Sanctum | super_admin |
| 6 | GET | `/api/device-logs` | Sanctum | super_admin |
