<?php

namespace App\Http\Controllers\Api;

use App\Actions\Category\IndexAction;
use App\Actions\Category\ShowAction;
use App\Actions\Category\CreateAction;
use App\Actions\Category\UpdateAction;
use App\Actions\Category\DeleteAction;
use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function __construct(
        private IndexAction $indexAction,
        private ShowAction $showAction,
        private CreateAction $createAction,
        private UpdateAction $updateAction,
        private DeleteAction $deleteAction,
    ) {}

    public function index(): JsonResponse
    {
        return response()->json(['data' => CategoryResource::collection($this->indexAction->execute())]);
    }

    public function show(int $id): JsonResponse
    {
        return response()->json(['data' => new CategoryResource($this->showAction->execute($id))]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:7',
        ]);

        return response()->json([
            'data' => new CategoryResource($this->createAction->execute($validated)),
            'message' => 'Category created successfully.',
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255|unique:categories,name,' . $id,
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:7',
            'is_active' => 'nullable|boolean',
        ]);

        return response()->json([
            'data' => new CategoryResource($this->updateAction->execute($id, $validated)),
            'message' => 'Category updated successfully.',
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->deleteAction->execute($id);
        return response()->json(['message' => 'Category deleted successfully.']);
    }
}
