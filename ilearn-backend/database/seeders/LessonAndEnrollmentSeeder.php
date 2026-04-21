<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LessonAndEnrollmentSeeder extends Seeder
{
    public function run(): void
    {
        $courses = [
            ['title' => 'Learn Python Programming With Joseph', 'category' => 'Programming', 'instructor_id' => 1],
            ['title' => 'JavaScript Fundamentals', 'category' => 'Programming', 'instructor_id' => 1],
            ['title' => 'React Complete Guide', 'category' => 'Frontend', 'instructor_id' => 1],
            ['title' => 'Node.js Backend Development', 'category' => 'Backend', 'instructor_id' => 1],
            ['title' => 'Database Design with MySQL', 'category' => 'Database', 'instructor_id' => 1],
            ['title' => 'UI/UX Design Principles', 'category' => 'Design', 'instructor_id' => 1],
            ['title' => 'AWS Cloud Practitioner', 'category' => 'Cloud', 'instructor_id' => 1],
            ['title' => 'Data Science with Python', 'category' => 'Data', 'instructor_id' => 1],
            ['title' => 'DevOps Essentials', 'category' => 'DevOps', 'instructor_id' => 1],
            ['title' => 'Machine Learning Basics', 'category' => 'AI', 'instructor_id' => 1],
        ];

        $courseIds = [];
        foreach ($courses as $index => $course) {
            $id = DB::table('courses')->insertGetId([
                'title' => $course['title'],
                'category' => $course['category'],
                'instructor_id' => $course['instructor_id'],
                'instructor' => 'Joseph',
                'description' => 'Learn ' . $course['title'] . ' with this comprehensive course.',
                'rating' => rand(35, 50) / 10,
                'total_students' => rand(100, 5000),
                'price' => rand(5000, 50000),
                'is_free' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $courseIds[] = $id;
        }

        $lessonTitles = [
            'Introduction',
            'Getting Started',
            'Core Concepts',
            'Advanced Topics',
            'Practical Examples',
            'Project Work',
            'Best Practices',
            'Summary & Next Steps',
        ];

        $allLessonIds = [];
        foreach ($courseIds as $courseId) {
            $lessonCount = rand(6, 8);
            $lessonIdsForCourse = [];
            for ($i = 1; $i <= $lessonCount; $i++) {
                $id = DB::table('lessons')->insertGetId([
                    'course_id' => $courseId,
                    'title' => $lessonTitles[$i - 1] ?? "Lesson $i",
                    'duration_seconds' => rand(300, 1800),
                    'order' => $i,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $lessonIdsForCourse[] = $id;
                $allLessonIds[$courseId] = $lessonIdsForCourse;
            }
        }

        $userIds = DB::table('users')->pluck('id');

        $enrolledCourseIndices = [0, 1, 2, 3];
        $inProgress30Indices = [0];
        $inProgress70Indices = [1];
        $notStartedIndices = [2, 3];

        foreach ($userIds as $userId) {
            foreach ($enrolledCourseIndices as $index) {
                $courseId = $courseIds[$index];
                $lessonIds = $allLessonIds[$courseId];
                $totalLessons = count($lessonIds);

                DB::table('course_enrollments')->insert([
                    'user_id' => $userId,
                    'course_id' => $courseId,
                    'progress_percent' => 0,
                    'enrolled_at' => now(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                if (in_array($index, $inProgress30Indices)) {
                    $completedCount = (int) round($totalLessons * 0.3);
                    $completedLessonIds = array_slice($lessonIds, 0, $completedCount);
                    foreach ($completedLessonIds as $lessonId) {
                        DB::table('lesson_progress')->insert([
                            'user_id' => $userId,
                            'lesson_id' => $lessonId,
                            'is_completed' => true,
                            'watched_at' => now(),
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                    DB::table('course_enrollments')
                        ->where('user_id', $userId)
                        ->where('course_id', $courseId)
                        ->update(['progress_percent' => 30]);
                }

                if (in_array($index, $inProgress70Indices)) {
                    $completedCount = (int) round($totalLessons * 0.7);
                    $completedLessonIds = array_slice($lessonIds, 0, $completedCount);
                    foreach ($completedLessonIds as $lessonId) {
                        DB::table('lesson_progress')->insert([
                            'user_id' => $userId,
                            'lesson_id' => $lessonId,
                            'is_completed' => true,
                            'watched_at' => now(),
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                    DB::table('course_enrollments')
                        ->where('user_id', $userId)
                        ->where('course_id', $courseId)
                        ->update(['progress_percent' => 70]);
                }
            }
        }
    }
}