<?php

use App\Models\Course;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\LessonProgressController;

Route::get('/courses', function () {
    return Course::all();
});

Route::get('/courses/all', [CourseController::class, 'all']);

Route::post('/login', [AuthController::class, 'login']);

Route::post('/register', [AuthController::class, 'register']);

Route::get('/dashboard', [DashboardController::class, 'index'])->middleware('auth:sanctum');
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/courses/enrolled', [CourseController::class, 'enrolled'])->middleware('auth:sanctum');
Route::get('/courses/recommended', [CourseController::class, 'recommended'])->middleware('auth:sanctum');

Route::post('/lessons/{lesson}/complete', [LessonProgressController::class, 'markComplete'])->middleware('auth:sanctum');