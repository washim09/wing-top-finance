<?php

namespace App\Http\Controllers\Api\V1\Public;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;

class BankController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([], 'Banks retrieved successfully');
    }
}
