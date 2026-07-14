<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([]);
    }

    public function show(int $id): JsonResponse
    {
        return $this->success(null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->success(null, 'Contact submission updated');
    }
}
