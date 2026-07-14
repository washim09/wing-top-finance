<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;

class DashboardController extends BaseApiController
{
    public function stats(): JsonResponse
    {
        return $this->success([
            'total_leads' => 0,
            'total_applications' => 0,
            'daily_applications' => 0,
            'monthly_applications' => 0,
            'conversion_rate' => 0,
            'total_visitors' => 0,
        ]);
    }

    public function charts(): JsonResponse
    {
        return $this->success([]);
    }

    public function activities(): JsonResponse
    {
        return $this->success([]);
    }
}
