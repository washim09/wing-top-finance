<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        return $this->success([]);
    }

    public function show(int $id): JsonResponse
    {
        return $this->success(null);
    }

    public function store(Request $request): JsonResponse
    {
        return $this->created(null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->success(null, 'Lead updated successfully');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->success(null, 'Lead deleted successfully');
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        return $this->success(null, 'Lead status updated');
    }

    public function assign(Request $request, int $id): JsonResponse
    {
        return $this->success(null, 'Lead assigned successfully');
    }

    public function addNote(Request $request, int $id): JsonResponse
    {
        return $this->created(null, 'Note added successfully');
    }

    public function activities(int $id): JsonResponse
    {
        return $this->success([]);
    }

    public function export(Request $request): JsonResponse
    {
        return $this->success(null, 'Export started');
    }
}
