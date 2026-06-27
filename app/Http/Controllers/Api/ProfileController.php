<?php

namespace App\Http\Controllers\Api;

use App\Actions\Profile\UpdateProfileAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Profile\UpdateProfileRequest;
use App\Http\Resources\ProfileResource;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function __construct(private UpdateProfileAction $updateProfileAction) {}

    public function show(Request $request): JsonResponse
    {
        return response()->json([
            'data' => new ProfileResource($request->user()),
        ]);
    }

    public function update(UpdateProfileRequest $request): JsonResponse
    {
        $user = $this->updateProfileAction->execute($request->user(), $request->validated());

        return response()->json([
            'data' => new ProfileResource($user),
            'message' => 'Profile updated successfully.',
        ]);
    }
}
