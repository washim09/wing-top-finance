<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| All API routes are prefixed with /api/v1 and use Sanctum authentication
| where required. Public routes are accessible without authentication.
|
*/

// API Version 1
Route::prefix('v1')->group(function () {

    // =========================================================================
    // Public Routes (No Authentication Required)
    // =========================================================================
    Route::prefix('public')->group(function () {
        // Loans
        Route::get('/loans', [\App\Http\Controllers\Api\V1\Public\LoanController::class, 'index']);
        Route::get('/loans/{slug}', [\App\Http\Controllers\Api\V1\Public\LoanController::class, 'showBySlug']);

        // Banks
        Route::get('/banks', [\App\Http\Controllers\Api\V1\Public\BankController::class, 'index']);

        // Blog
        Route::get('/blog', [\App\Http\Controllers\Api\V1\Public\BlogController::class, 'index']);
        Route::get('/blog/categories', [\App\Http\Controllers\Api\V1\Public\BlogController::class, 'categories']);
        Route::get('/blog/{slug}', [\App\Http\Controllers\Api\V1\Public\BlogController::class, 'showBySlug']);

        // Testimonials
        Route::get('/testimonials', [\App\Http\Controllers\Api\V1\Public\TestimonialController::class, 'index']);

        // FAQs
        Route::get('/faqs', [\App\Http\Controllers\Api\V1\Public\FaqController::class, 'index']);

        // Pages
        Route::get('/pages/{slug}', [\App\Http\Controllers\Api\V1\Public\PageController::class, 'showBySlug']);

        // Contact Form Submission
        Route::post('/contact', [\App\Http\Controllers\Api\V1\Public\ContactController::class, 'store']);

        // Lead Submission (Loan Application)
        Route::post('/leads', [\App\Http\Controllers\Api\V1\Public\LeadController::class, 'store']);

        // Newsletter
        Route::post('/newsletter/subscribe', [\App\Http\Controllers\Api\V1\Public\NewsletterController::class, 'subscribe']);
        Route::post('/newsletter/unsubscribe', [\App\Http\Controllers\Api\V1\Public\NewsletterController::class, 'unsubscribe']);
    });

    // =========================================================================
    // Authentication Routes
    // =========================================================================
    Route::prefix('auth')->group(function () {
        Route::post('/login', [\App\Http\Controllers\Api\V1\Auth\AuthController::class, 'login']);
        Route::post('/forgot-password', [\App\Http\Controllers\Api\V1\Auth\AuthController::class, 'forgotPassword']);
        Route::post('/reset-password', [\App\Http\Controllers\Api\V1\Auth\AuthController::class, 'resetPassword']);

        Route::middleware('auth:sanctum')->group(function () {
            Route::get('/me', [\App\Http\Controllers\Api\V1\Auth\AuthController::class, 'me']);
            Route::post('/logout', [\App\Http\Controllers\Api\V1\Auth\AuthController::class, 'logout']);
        });
    });

    // =========================================================================
    // Protected Admin Routes (Authentication Required)
    // =========================================================================
    Route::middleware('auth:sanctum')->group(function () {

        // Dashboard
        Route::prefix('dashboard')->group(function () {
            Route::get('/stats', [\App\Http\Controllers\Api\V1\Admin\DashboardController::class, 'stats']);
            Route::get('/charts', [\App\Http\Controllers\Api\V1\Admin\DashboardController::class, 'charts']);
            Route::get('/activities', [\App\Http\Controllers\Api\V1\Admin\DashboardController::class, 'activities']);
        });

        // Leads Management
        Route::apiResource('leads', \App\Http\Controllers\Api\V1\Admin\LeadController::class);
        Route::patch('/leads/{lead}/status', [\App\Http\Controllers\Api\V1\Admin\LeadController::class, 'updateStatus']);
        Route::patch('/leads/{lead}/assign', [\App\Http\Controllers\Api\V1\Admin\LeadController::class, 'assign']);
        Route::post('/leads/{lead}/notes', [\App\Http\Controllers\Api\V1\Admin\LeadController::class, 'addNote']);
        Route::get('/leads/{lead}/activities', [\App\Http\Controllers\Api\V1\Admin\LeadController::class, 'activities']);
        Route::get('/leads/export', [\App\Http\Controllers\Api\V1\Admin\LeadController::class, 'export']);

        // Loans Management
        Route::apiResource('loans', \App\Http\Controllers\Api\V1\Admin\LoanController::class);

        // Banks Management
        Route::apiResource('banks', \App\Http\Controllers\Api\V1\Admin\BankController::class);

        // Blog Management
        Route::apiResource('blog', \App\Http\Controllers\Api\V1\Admin\BlogController::class);
        Route::apiResource('blog/categories', \App\Http\Controllers\Api\V1\Admin\BlogCategoryController::class);

        // Pages / CMS
        Route::apiResource('pages', \App\Http\Controllers\Api\V1\Admin\PageController::class);

        // Testimonials
        Route::apiResource('testimonials', \App\Http\Controllers\Api\V1\Admin\TestimonialController::class);

        // FAQs
        Route::apiResource('faqs', \App\Http\Controllers\Api\V1\Admin\FaqController::class);

        // Contact Submissions
        Route::apiResource('contact', \App\Http\Controllers\Api\V1\Admin\ContactController::class)->only(['index', 'show', 'update']);

        // Users Management
        Route::apiResource('users', \App\Http\Controllers\Api\V1\Admin\UserController::class);

        // Media
        Route::get('/media', [\App\Http\Controllers\Api\V1\Admin\MediaController::class, 'index']);
        Route::post('/media/upload', [\App\Http\Controllers\Api\V1\Admin\MediaController::class, 'upload']);
        Route::delete('/media/{media}', [\App\Http\Controllers\Api\V1\Admin\MediaController::class, 'destroy']);

        // Settings
        Route::get('/settings', [\App\Http\Controllers\Api\V1\Admin\SettingController::class, 'index']);
        Route::put('/settings', [\App\Http\Controllers\Api\V1\Admin\SettingController::class, 'update']);
    });
});
