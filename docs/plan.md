# Implementation Plan: Event Management System

**Total estimate:** ~17 working days
**Stack:** Laravel 13 + React 18 (`resources/js/`) + MySQL + Tailwind v4 + shadcn/ui + Sanctum

---

## Phase 1: Foundation — Auth & User System (4 days)

**Goal:** Users can register, verify email, log in via OTP, and land on a role-based dashboard.

### Backend
- [ ] Extend User model (role, onboarding_status, status, avatar, phone, bio, location, timezone)
- [ ] Create `email_verifications` and `otp_verifications` migrations
- [ ] RegisterAction, SendEmailVerificationAction, VerifyEmailAction
- [ ] LoginAction, GenerateOtpAction, VerifyOtpAction, LogoutAction
- [ ] Auth FormRequests (Register, Login, VerifyEmail, VerifyOtp)
- [ ] AuthController, UserResource, AuthResource
- [ ] Routes: register, login, verify-email, resend-verification, verify-otp, resend-otp, logout, user
- [ ] Email templates: otp.blade.php, email-verification.blade.php, welcome.blade.php
- [ ] Seed test users (admin, organizer, user)

### Frontend
- [ ] Bootstrap React app with Router, AuthContext, axios
- [ ] AuthContext (user, token, login, register, verifyOtp, logout)
- [ ] Layouts: PublicLayout, AuthLayout, DashboardLayout
- [ ] Register page, VerifyEmail page, Login page, VerifyOTP page
- [ ] ForgotPassword / ResetPassword pages
- [ ] Role-based Dashboard page
- [ ] api.js service with interceptors

---

## Phase 2: Profile & Settings (1 day)

**Goal:** Users can view/edit their profile and configure app settings.

### Backend
- [ ] UpdateProfileAction, UpdateSettingsAction
- [ ] UpdateProfileRequest, UpdateSettingsRequest
- [ ] ProfileResource, SettingsController
- [ ] Routes: GET/PUT /api/profile, GET/PUT /api/settings

### Frontend
- [ ] Profile page (avatar, name, phone, bio, location, timezone)
- [ ] Settings page (notifications prefs, theme, language)

---

## Phase 3: Event Management (4 days)

**Goal:** Organizers CRUD events; users browse, search, and view details.

### Backend
- [ ] `categories` and `events` migrations
- [ ] Category model, Event model (with relationships)
- [ ] Category CRUD Actions + Controller
- [ ] Event CRUD Actions + SearchAction
- [ ] EventFormRequests, EventResource, CategoryResource
- [ ] Routes: Event CRUD + search, Category CRUD
- [ ] Seed 8-10 default categories

### Frontend
- [ ] MyEvents page (organizer list)
- [ ] CreateEvent page, EditEvent page
- [ ] BrowseEvents page (search, filter, paginate)
- [ ] EventDetails page (public)
- [ ] Admin Categories page

---

## Phase 4: Registrations & Notifications (3 days)

**Goal:** Users register for events; system sends and manages notifications.

### Backend
- [ ] `registrations` and `notifications` migrations
- [ ] Registration model, Notification model
- [ ] RegisterForEventAction, CancelRegistrationAction, ListAttendeesAction
- [ ] Notification Actions (list, mark-read, mark-all-read)
- [ ] RegisterEventRequest, NotificationController
- [ ] Routes: register, cancel, attendees, notifications

### Frontend
- [ ] MyRegistrations page (user)
- [ ] Attendees page (organizer)
- [ ] Register button on EventDetails
- [ ] Notifications dropdown + mark read

---

## Phase 5: Messaging (2 days)

**Goal:** Users message organizers; organizers reply.

### Backend
- [ ] `conversations`, `conversation_user`, `messages` migrations
- [ ] Conversation model, Message model
- [ ] Conversation Actions (create, list, show)
- [ ] Message Actions (send, list)
- [ ] FormRequests, Resources, MessageController
- [ ] Routes: conversations CRUD, messages CRUD

### Frontend
- [ ] Messages page (sidebar + thread)
- [ ] Start conversation on EventDetails
- [ ] Unread indicators

---

## Phase 6: Governance — Admin, Reports & Logging (3 days)

**Goal:** Super_admins have full visibility; all actions are audited.

### Backend
- [ ] `activity_logs`, `login_logs`, `device_logs` migrations
- [ ] Log models (ActivityLog, LoginLog, DeviceLog)
- [ ] Activity logging middleware/listener
- [ ] Log controllers (index only)
- [ ] Admin controllers (users, events, reports)
- [ ] Routes: admin/*, activity-logs, login-logs, device-logs

### Frontend
- [ ] Admin Users page (table, suspend/activate)
- [ ] Admin Events page (all events, filter)
- [ ] Reports page (stats, charts, CSV export)
- [ ] Activity Logs page, Login Logs page, Device Logs page

---

## Progress Legend

- `[ ]` — Not started
- `[~]` — In progress
- `[x]` — Done
