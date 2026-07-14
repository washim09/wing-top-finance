<?php

namespace App\Http\Controllers\Api\V1\Public;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;

class PageController extends BaseApiController
{
    public function showBySlug(string $slug): JsonResponse
    {
        return $this->success(null, 'Page retrieved');
    }
}
