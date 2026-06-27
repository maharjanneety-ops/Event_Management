<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LoginLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LoginLogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $logs = LoginLog::with('user')
            ->latest('login_at')
            ->paginate(30);

        return response()->json($logs);
    }
}
