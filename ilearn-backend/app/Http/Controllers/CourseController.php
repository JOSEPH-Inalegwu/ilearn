<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CourseController extends Controller
{
    public function all(Request $request)
    {
        $courses = DB::table('courses as c')
            ->join('users as u', 'c.instructor_id', '=', 'u.id')
            ->orderByDesc('c.rating')
            ->select(
                'c.id',
                'c.title',
                'c.description',
                'c.category',
                'c.rating',
                'c.thumbnail',
                'c.price',
                'c.is_free',
                'c.total_students',
                'c.duration',
                'u.name as instructor_name'
            )
            ->get();

        return response()->json($courses);
    }

    public function enrolled(Request $request)
    {
        $user = $request->user();

        $courses = DB::table('course_enrollments as ce')
            ->join('courses as c', 'ce.course_id', '=', 'c.id')
            ->join('users as u', 'c.instructor_id', '=', 'u.id')
            ->where('ce.user_id', $user->id)
            ->select(
                'c.id',
                'c.title',
                'c.category',
                'c.rating',
                'c.thumbnail',
                'c.price',
                'c.is_free',
                'u.name as instructor_name',
                'ce.progress_percent'
            )
            ->get();

        return response()->json($courses);
    }

    public function recommended(Request $request)
    {
        $user = $request->user();

        $enrolledCourseIds = DB::table('course_enrollments')
            ->where('user_id', $user->id)
            ->pluck('course_id');

        $courses = DB::table('courses as c')
            ->join('users as u', 'c.instructor_id', '=', 'u.id')
            ->whereNotIn('c.id', $enrolledCourseIds)
            ->orderByDesc('c.rating')
            ->limit(6)
            ->select(
                'c.id',
                'c.title',
                'c.category',
                'c.rating',
                'c.thumbnail',
                'c.price',
                'c.is_free',
                'c.total_students',
                'u.name as instructor_name'
            )
            ->get();

        return response()->json($courses);
    }
}