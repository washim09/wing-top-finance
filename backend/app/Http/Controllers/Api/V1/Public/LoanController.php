<?php

namespace App\Http\Controllers\Api\V1\Public;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;

class LoanController extends BaseApiController
{
    public function index(): JsonResponse
    {
        // Will be implemented with repository pattern in Phase 3
        return $this->success([], 'Loans retrieved successfully');
    }

    public function showBySlug(string $slug): JsonResponse
    {
        // Will be implemented with repository pattern in Phase 3
        return $this->success(null, 'Loan details retrieved');
    }
}
