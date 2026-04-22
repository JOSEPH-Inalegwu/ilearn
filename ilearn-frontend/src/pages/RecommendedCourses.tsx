import { useState, useEffect } from "react";
import { Clock, Users, Star, Search, BookOpen, ChevronRight } from "lucide-react";
import api from "../lib/axios";
import { Sidebar } from "../components/Sidebar";
import { Link } from "react-router-dom";

export const RecommendedCourses = () => {
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeNav, setActiveNav] = useState("My Courses");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/courses/recommended');
                setCourses(res.data);
            } catch (error) {
                console.error('Failed to fetch courses:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredCourses = courses.filter((c: any) =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
                <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-sm text-slate-500">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

            <main className="flex-1 flex flex-col w-full overflow-hidden">
                <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white border-b border-slate-200/60 shadow-sm">
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900">Recommended</h1>
                        <p className="text-sm text-slate-500 hidden sm:block">Courses picked for you</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto space-y-6">
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <div className="relative flex-1 sm:w-80">
                                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search courses..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <span>{filteredCourses.length} results</span>
                            </div>
                        </div>

                        {filteredCourses.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-12 text-center">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <BookOpen size={24} className="text-slate-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">No courses found</h3>
                                <p className="text-slate-500">Try adjusting your search</p>
                            </div>
                        ) : (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                {filteredCourses.map((course: any) => (
                                    <Link
                                        key={course.id}
                                        to={`/courses/${course.id}`}
                                        className="group bg-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden block"
                                    >
                                        <div className="relative h-36 bg-slate-100 overflow-hidden">
                                            <img
                                                src={`/courses/course_${course.id}.jpg`}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                            />
                                            <div className="absolute top-3 left-3">
                                                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-slate-700 shadow-sm">
                                                    {course.category || 'General'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2 text-sm min-h-[2.5rem]">{course.title}</h3>
                                            <p className="text-xs text-slate-500 mb-3">{course.instructor_name}</p>

                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                                    <Users size={12} />
                                                    <span>{course.total_students || 0}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-xs text-amber-500 font-medium">
                                                    <Star size={12} className="fill-current" />
                                                    <span>{course.rating || '0.0'}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                                    <Clock size={12} />
                                                    <span>{course.duration || '0h'}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                                                    Enroll <ChevronRight size={12} />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};