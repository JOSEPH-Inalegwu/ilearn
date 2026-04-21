<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LessonProgressController extends Controller
{
    public function markComplete(Request $request, $lesson)
    {
        $user = $request->user();

        $lessonData = DB::table('lessons')
            ->where('id', $lesson)
            ->first();

        if (!$lessonData) {
            return response()->json(['message' => 'Lesson not found'], 404);
        }

        DB::table('lesson_progress')->updateOrInsert(
            [
                'user_id' => $user->id,
                'lesson_id' => $lesson,
            ],
            [
                'is_completed' => true,
                'watched_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        $totalLessons = DB::table('lessons')
            ->where('course_id', $lessonData->course_id)
            ->count();

        $completedLessons = DB::table('lesson_progress as lp')
            ->join('lessons as l', 'lp.lesson_id', '=', 'l.id')
            ->where('lp.user_id', $user->id)
            ->where('l.course_id', $lessonData->course_id)
            ->where('lp.is_completed', true)
            ->count();

        $progressPercent = $totalLessons > 0 
            ? round(($completedLessons / $totalLessons) * 100) 
            : 0;

        DB::table('course_enrollments')
            ->where('user_id', $user->id)
            ->where('course_id', $lessonData->course_id)
            ->update(['progress_percent' => $progressPercent]);

        $enrollment = DB::table('course_enrollments as ce')
            ->join('courses as c', 'ce.course_id', '=', 'c.id')
            ->where('ce.user_id', $user->id)
            ->where('ce.course_id', $lessonData->course_id)
            ->select('c.*', 'ce.progress_percent')
            ->first();

        return response()->json($enrollment);
    }
}