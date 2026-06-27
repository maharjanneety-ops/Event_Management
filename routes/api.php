<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\SettingsController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\AdminUserController;
use App\Http\Controllers\Api\AdminEventController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\ActivityLogController;
use App\Http\Controllers\Api\LoginLogController;
use App\Http\Controllers\Api\DeviceLogController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\WaitlistController;
use Illuminate\Support\Facades\Route;

// Phase 1 - Auth (public) with rate limiting
Route::prefix('auth')->middleware('throttle:10,1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/verify-email', [AuthController::class, 'verifyEmail']);
    Route::post('/resend-verification', [AuthController::class, 'resendVerification']);
    Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
    Route::post('/resend-otp', [AuthController::class, 'resendOtp']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
});

// Phase 3 - Public event browsing
Route::get('/events/all', [EventController::class, 'all']);
Route::get('/events/search', [EventController::class, 'search']);
Route::get('/events/{id}', [EventController::class, 'show']);

// Reviews - public read
Route::get('/events/{event}/reviews', [ReviewController::class, 'forEvent']);

// Stripe webhook - public
Route::post('/stripe/webhook', [PaymentController::class, 'webhook']);

// Payment success/cancel callbacks - public
Route::get('/payment/success', [PaymentController::class, 'success']);
Route::get('/payment/cancel', [PaymentController::class, 'cancel']);

// Categories - public read (needed by BrowseEvents page)
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);

// Protected routes with activity logging
Route::middleware(['auth:sanctum', 'log.activity'])->group(function () {
    // Phase 1 - Auth
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Phase 2 - Profile & Settings
    Route::get('/profile', [ProfileController::class, 'show']);
    Route::post('/profile', [ProfileController::class, 'update']);
    Route::get('/settings', [SettingsController::class, 'show']);
    Route::post('/settings', [SettingsController::class, 'update']);

    // Users directory
    Route::get('/users', [UserController::class, 'index']);

    // Phase 3 - Categories (authenticated write)
    Route::post('/categories', [CategoryController::class, 'store'])->middleware('role:super_admin');
    Route::put('/categories/{id}', [CategoryController::class, 'update'])->middleware('role:super_admin');
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy'])->middleware('role:super_admin');

    // Phase 3 - Events (authenticated)
    Route::get('/events', [EventController::class, 'index']);
    Route::post('/events', [EventController::class, 'store']);
    Route::put('/events/{id}', [EventController::class, 'update']);
    Route::delete('/events/{id}', [EventController::class, 'destroy']);

    // Phase 4 - Registrations
    Route::post('/events/register', [RegistrationController::class, 'register']);
    Route::post('/events/cancel', [RegistrationController::class, 'cancel']);
    Route::get('/events/{id}/attendees', [RegistrationController::class, 'attendees']);
    Route::get('/my-registrations', [RegistrationController::class, 'myRegistrations']);

    // Phase 4 - Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::post('/notifications/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);

    // Phase 5 - Messaging
    Route::get('/conversations', [MessageController::class, 'index']);
    Route::post('/conversations', [MessageController::class, 'store']);
    Route::get('/conversations/{id}', [MessageController::class, 'show']);
    Route::get('/messages', [MessageController::class, 'messages']);
    Route::post('/messages', [MessageController::class, 'send']);
    Route::post('/messages/read', [MessageController::class, 'markRead']);

    // Reviews - authenticated write
    Route::post('/reviews', [ReviewController::class, 'store']);

    // Favorites
    Route::post('/events/{event}/favorite', [FavoriteController::class, 'toggle']);
    Route::get('/events/{event}/favorite/status', [FavoriteController::class, 'status']);
    Route::get('/my-favorites', [FavoriteController::class, 'index']);

    // Payments
    Route::post('/checkout', [PaymentController::class, 'checkout']);
    Route::get('/payments/history', [PaymentController::class, 'history']);

    // Waitlist
    Route::post('/events/{event}/waitlist/join', [WaitlistController::class, 'join']);
    Route::post('/events/{event}/waitlist/leave', [WaitlistController::class, 'leave']);
    Route::get('/events/{event}/waitlist/status', [WaitlistController::class, 'status']);
    Route::get('/my-waitlists', [WaitlistController::class, 'myWaitlists']);

    // Phase 6 - Admin
    Route::prefix('admin')->middleware('role:super_admin')->group(function () {
        Route::get('/users', [AdminUserController::class, 'index']);
        Route::put('/users/{id}', [AdminUserController::class, 'update']);
        Route::get('/events', [AdminEventController::class, 'index']);
        Route::get('/reports/summary', [ReportController::class, 'summary']);
        Route::get('/reports/registrations-over-time', [ReportController::class, 'registrationsOverTime']);
        Route::get('/reports/events-by-category', [ReportController::class, 'eventsByCategory']);
        Route::get('/payments', [PaymentController::class, 'history']);
    });

    // Phase 6 - Logs
    Route::get('/activity-logs', [ActivityLogController::class, 'index'])->middleware('role:super_admin');
    Route::get('/login-logs', [LoginLogController::class, 'index'])->middleware('role:super_admin');
    Route::get('/device-logs', [DeviceLogController::class, 'index'])->middleware('role:super_admin');
});
