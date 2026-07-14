<?php

namespace App\Http\Controllers\Api\V1\Public;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController extends BaseApiController
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'mobile' => 'required|string|max:15',
            'gender' => 'required|in:male,female,other',
            'loan_amount' => 'required|numeric|min:10000',
            'employment_type' => 'required|string',
            'company_name' => 'required|string|max:255',
            'monthly_income' => 'required|numeric|min:0',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
            'existing_emi' => 'required|numeric|min:0',
            'credit_score' => 'nullable|integer|min:300|max:900',
            'loan_purpose' => 'required|string',
            'preferred_bank' => 'nullable|string',
            'loan_tenure' => 'required|integer|min:1|max:30',
            'existing_loans' => 'required|integer|min:0',
            'pan_number' => 'nullable|string|regex:/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/',
            'loan_type' => 'required|string',
            'terms_accepted' => 'required|accepted',
        ]);

        // Lead creation will be handled after models are built in Phase 2
        // For now, return success response structure
        return $this->created($validated, 'Your loan application has been submitted successfully.');
    }
}
