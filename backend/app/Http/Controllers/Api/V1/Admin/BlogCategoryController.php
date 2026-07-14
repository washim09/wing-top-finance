<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BlogCategoryController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([]);
    }

    public function store(Request $request): JsonResponse
    {
        return $this->created(null);
    }

    public function show(int $id): JsonResponse
    {
        return $this->success(null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->success(null, 'Category updated successfully');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->success(null, 'Category deleted successfully');
    }
}
