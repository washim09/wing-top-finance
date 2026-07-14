<?php

namespace App\Http\Controllers\Api\V1\Public;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;

class BlogController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([], 'Blog posts retrieved successfully');
    }

    public function categories(): JsonResponse
    {
        return $this->success([], 'Blog categories retrieved successfully');
    }

    public function showBySlug(string $slug): JsonResponse
    {
        return $this->success(null, 'Blog post retrieved');
    }
}
