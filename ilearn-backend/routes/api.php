<?php

use App\Models\Course;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::get('/courses', function () {
    return Course::all();
});

Route::post('/login', [AuthController::class, 'login']);

Route::post('/register', [AuthController::class, 'register']);