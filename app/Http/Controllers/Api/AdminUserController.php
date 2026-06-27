<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $users = User::latest()->paginate(20);

        return response()->json(UserResource::collection($users)->response()->getData());
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'role' => 'nullable|in:super_admin,organizer,user',
            'status' => 'nullable|in:active,suspended,banned',
        ]);

        $user = User::findOrFail($id);
        $user->update($validated);

        return response()->json([
            'data' => new UserResource($user->fresh()),
            'message' => 'User updated successfully.',
        ]);
    }
}
