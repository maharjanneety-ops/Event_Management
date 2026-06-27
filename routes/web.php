<?php

use App\Actions\Auth\VerifyEmailAction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;

// Server-side email verification (works without JavaScript)
Route::get('/verify-email', function (Request $request, VerifyEmailAction $verifyEmail) {
    $token = $request->query('token');

    if (!$token) {
        return redirect('/login');
    }

    try {
        $verifyEmail->execute($token);
        return redirect('/login?verified=1');
    } catch (ValidationException $e) {
        return redirect('/login?verified=0');
    }
});

// Serve the React SPA for all other routes
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');

