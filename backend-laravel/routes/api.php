<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\InstitucionController;

Route::get('/institucion', [InstitucionController::class, 'index']);