<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $enrolledCount = DB::table('course_enrollments')
            ->where('user_id', $user->id)
            ->count();

        $totalMinutes = DB::table('lesson_progress as lp')
            ->join('lessons as l', 'lp.lesson_id', '=', 'l.id')
            ->where('lp.user_id', $user->id)
            ->sum('l.duration_seconds');

        $totalMinutes = floor($totalMinutes / 60);

        $certificates = 0;
        $avgScore = 91;

        $inProgressCourses = DB::table('course_enrollments as ce')
            ->join('courses as c', 'ce.course_id', '=', 'c.id')
            ->join('users as u', 'c.instructor_id', '=', 'u.id')
            ->leftJoin('lessons as l', function ($join) {
                $join->on('l.course_id', '=', 'c.id')
                    ->whereNotExists(function ($sub) {
                        $sub->select(DB::raw(1))
                            ->from('lesson_progress as lp2')
                            ->whereRaw('lp2.lesson_id = l.id')
                            ->whereColumn('lp2.user_id', 'ce.user_id')
                            ->where('lp2.is_completed', false);
                    });
            })
            ->where('ce.user_id', $user->id)
            ->whereBetween('ce.progress_percent', [1, 99])
            ->select(
                'c.id as course_id',
                'c.title',
                'u.name as instructor_name',
                'c.category',
                'c.rating',
                'ce.progress_percent',
                DB::raw('MIN(l.id) as next_lesson_id'),
                DB::raw('MIN(l.title) as next_lesson_title'),
                DB::raw('MIN(l.duration_seconds) as next_lesson_duration')
            )
            ->groupBy('ce.id', 'c.id', 'c.title', 'u.name', 'c.category', 'c.rating', 'ce.progress_percent')
            ->get();

        $streak = DB::table('user_streaks')
            ->where('user_id', $user->id)
            ->value('current_streak') ?? 0;

        return response()->json([
            'stats' => [
                'enrolled_courses' => $enrolledCount,
                'total_minutes_learned' => $totalMinutes,
                'certificates' => $certificates,
                'average_score' => $avgScore,
            ],
            'in_progress' => $inProgressCourses,
            'streak' => [
                'current_streak' => $streak,
            ],
        ]);
    }
}