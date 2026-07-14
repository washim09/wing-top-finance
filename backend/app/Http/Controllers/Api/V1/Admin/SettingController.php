<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([]);
    }

    public function update(Request $request): JsonResponse
    {
        return $this->success(null, 'Settings updated successfully');
    }
}
