<?php

namespace App\Http\Controllers\Api;

use App\Actions\Settings\UpdateSettingsAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\UpdateSettingsRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function __construct(private UpdateSettingsAction $updateSettingsAction) {}

    public function show(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $request->user()->preferences ?? [],
        ]);
    }

    public function update(UpdateSettingsRequest $request): JsonResponse
    {
        $user = $this->updateSettingsAction->execute($request->user(), $request->validated());

        return response()->json([
            'data' => $user->preferences,
            'message' => 'Settings updated successfully.',
        ]);
    }
}
