<?php

namespace App\Http\Controllers\Api;

use App\Actions\Event\CreateAction;
use App\Actions\Event\UpdateAction;
use App\Actions\Event\DeleteAction;
use App\Actions\Event\ListAction;
use App\Actions\Event\ShowAction;
use App\Actions\Event\SearchAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Event\StoreEventRequest;
use App\Http\Requests\Event\UpdateEventRequest;
use App\Http\Resources\EventResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function __construct(
        private CreateAction $createAction,
        private UpdateAction $updateAction,
        private DeleteAction $deleteAction,
        private ListAction $listAction,
        private ShowAction $showAction,
        private SearchAction $searchAction,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $filters = $request->only(['status', 'category_id', 'search']);

        if ($request->user()->role === 'organizer') {
            $filters['organizer_id'] = $request->user()->id;
        }

        return response()->json(EventResource::collection($this->listAction->execute($filters))->response()->getData());
    }

    public function store(StoreEventRequest $request): JsonResponse
    {
        return response()->json([
            'data' => new EventResource($this->createAction->execute($request->validated(), $request->user()->id)),
            'message' => 'Event created successfully.',
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        return response()->json([
            'data' => new EventResource($this->showAction->execute($id)),
        ]);
    }

    public function update(UpdateEventRequest $request, int $id): JsonResponse
    {
        return response()->json([
            'data' => new EventResource($this->updateAction->execute($id, $request->validated(), $request->user()->id)),
            'message' => 'Event updated successfully.',
        ]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $this->deleteAction->execute($id, $request->user()->id);
        return response()->json(['message' => 'Event deleted successfully.']);
    }

    public function all(Request $request): JsonResponse
    {
        return response()->json(EventResource::collection(
            $this->searchAction->execute($request->only(['search', 'category_id', 'city', 'date_from', 'date_to', 'featured']))
        )->response()->getData());
    }

    public function search(Request $request): JsonResponse
    {
        return response()->json(EventResource::collection(
            $this->searchAction->execute($request->only(['search', 'category_id', 'city', 'date_from', 'date_to']))
        )->response()->getData());
    }
}
