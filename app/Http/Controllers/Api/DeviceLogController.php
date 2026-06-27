<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DeviceLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DeviceLogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $logs = DeviceLog::with('user')
            ->latest('last_active_at')
            ->paginate(30);

        return response()->json($logs);
    }
}
