<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\V1\BaseApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MediaController extends BaseApiController
{
    public function index(): JsonResponse
    {
        return $this->success([]);
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|max:10240|mimes:jpg,jpeg,png,gif,webp,svg,pdf,doc,docx',
        ]);

        return $this->created(null, 'File uploaded successfully');
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->success(null, 'File deleted');
    }
}
