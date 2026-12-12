<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\InstitucionService;
use Illuminate\Http\JsonResponse;

class InstitucionController extends Controller
{
    public function __construct(protected InstitucionService $institucionService) {}

    public function index(): JsonResponse
    {
        return response()->json($this->institucionService->obtenerDatosCompletos());
    }
}