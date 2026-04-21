<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            if (!Schema::hasColumn('courses', 'instructor_id')) {
                $table->foreignId('instructor_id')->nullable()->after('instructor');
            }
            if (!Schema::hasColumn('courses', 'category')) {
                $table->string('category')->nullable()->after('instructor_id');
            }
            if (!Schema::hasColumn('courses', 'thumbnail')) {
                $table->string('thumbnail')->nullable()->after('description');
            }
            if (!Schema::hasColumn('courses', 'rating')) {
                $table->decimal('rating', 3, 2)->default(0)->after('thumbnail');
            }
            if (!Schema::hasColumn('courses', 'total_students')) {
                $table->unsignedInteger('total_students')->default(0)->after('rating');
            }
            if (!Schema::hasColumn('courses', 'is_free')) {
                $table->boolean('is_free')->default(true)->after('price');
            }
            $table->index('category');
        });
    }

    public function down(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            $table->dropForeign(['instructor_id']);
            $table->dropColumn(['instructor_id', 'category', 'thumbnail', 'rating', 'total_students', 'is_free']);
            $table->dropIndex(['courses_category_index']);
        });
    }
};