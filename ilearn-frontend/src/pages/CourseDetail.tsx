import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, Clock, Users, Star, CheckCircle, ChevronLeft, ChevronDown } from "lucide-react";
import api from "../lib/axios";
import { Sidebar } from "../components/Sidebar";
import { LessonViewer } from "../components/LessonViewer";

export const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeNav, setActiveNav] = useState("My Courses");
    const [course, setCourse] = useState<any>(null);
    const [lessons, setLessons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeLesson, setActiveLesson] = useState<any>(null);
    const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get(`/courses/${id}`);
                setCourse(res.data.course);
                setLessons(res.data.lessons || []);
                const initial: Record<string, boolean> = {};
                (res.data.modules || []).forEach((m: any) => { initial[m.id] = true; });
                setExpandedModules(initial);
            } catch (error) {
                console.error('Failed to fetch course:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const toggleModule = (moduleId: string) => {
        setExpandedModules(prev => ({ ...prev, [moduleId]: !prev[moduleId] }));
    };

    const handleLessonComplete = async (lessonId: number) => {
        try {
            await api.post(`/lessons/${lessonId}/complete`);
            setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, completed: true } : l));
        } catch (error) {
            console.error('Failed to complete lesson:', error);
        }
    };

    const getProgressColor = (percent: number) => {
        if (percent >= 70) return "bg-emerald-500";
        if (percent >= 40) return "bg-amber-500";
        return "bg-blue-600";
    };

    const completedCount = lessons.filter((l: any) => l.completed).length;
    const progressPercent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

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

    if (activeLesson) {
        return (
            <LessonViewer
                lesson={activeLesson}
                onClose={() => setActiveLesson(null)}
                onComplete={() => handleLessonComplete(activeLesson.id)}
            />
        );
    }

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

            <main className="flex-1 flex flex-col w-full overflow-hidden">
                <header className="h-16 flex items-center px-6 lg:px-8 bg-white border-b border-slate-200/60 shadow-sm">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors mr-4"
                    >
                        <ChevronLeft size={18} />
                        <span>Back</span>
                    </button>
                    <div className="h-6 w-px bg-slate-200 mr-4" />
                    <h1 className="text-lg font-semibold text-slate-900 truncate">{course?.title}</h1>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-5xl mx-auto space-y-6">
                        <div className="grid lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                                    <div className="relative h-52 bg-slate-100">
                                        <img
                                            src={`/courses/course_${id}.jpg`}
                                            alt={course?.title}
                                            className="w-full h-full object-cover"
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                        <button className="absolute bottom-4 left-4 px-5 py-2.5 bg-white/90 backdrop-blur-sm rounded-xl text-sm font-semibold text-slate-900 hover:bg-white transition-colors shadow-lg flex items-center gap-2">
                                            <Play size={16} fill="currentColor" />
                                            {progressPercent > 0 ? 'Continue Learning' : 'Start Course'}
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6">
                                    <h2 className="text-base font-semibold text-slate-900 mb-3">About this course</h2>
                                    <p className="text-sm text-slate-600 leading-relaxed">{course?.description}</p>
                                    <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100">
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Users size={14} />
                                            <span>{course?.total_students || 0} students</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-amber-500 font-medium">
                                            <Star size={14} className="fill-current" />
                                            <span>{course?.rating || '0.0'}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Clock size={14} />
                                            <span>{course?.duration || '0h'} total</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-5">
                                    <div className="text-sm font-semibold text-slate-900 mb-4">Your Progress</div>
                                    <div className="text-3xl font-bold text-slate-900 mb-2">{progressPercent}%</div>
                                    <div className="text-xs text-slate-500 mb-4">{completedCount} of {lessons.length} lessons completed</div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${getProgressColor(progressPercent)} transition-all duration-500`} style={{ width: `${progressPercent}%` }} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100">
                                <h2 className="text-base font-semibold text-slate-900">Course Content</h2>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {lessons.reduce((acc: any[], lesson: any) => {
                                    const mod = lesson.module || 'Module 1';
                                    const existing = acc.find((a: any) => a.module === mod);
                                    if (existing) {
                                        existing.lessons.push(lesson);
                                    } else {
                                        acc.push({ module: mod, lessons: [lesson] });
                                    }
                                    return acc;
                                }, []).map((group: any, gi: number) => (
                                    <div key={gi}>
                                        <button
                                            onClick={() => toggleModule(group.module)}
                                            className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${group.lessons.every((l: any) => l.completed) ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                                                    {group.lessons.every((l: any) => l.completed) ? <CheckCircle size={16} /> : gi + 1}
                                                </div>
                                                <span className="text-sm font-medium text-slate-900">{group.module}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-xs text-slate-500">{group.lessons.filter((l: any) => l.completed).length}/{group.lessons.length}</span>
                                                <ChevronDown size={16} className={`text-slate-400 transition-transform ${expandedModules[group.module] ? 'rotate-180' : ''}`} />
                                            </div>
                                        </button>
                                        {expandedModules[group.module] && (
                                            <div className="bg-slate-50/50">
                                                {group.lessons.map((lesson: any) => (
                                                    <button
                                                        key={lesson.id}
                                                        onClick={() => setActiveLesson(lesson)}
                                                        className="w-full flex items-center gap-4 px-6 py-3 hover:bg-white transition-colors text-left"
                                                    >
                                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${lesson.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-white border border-slate-200 text-slate-500'}`}>
                                                            {lesson.completed ? <CheckCircle size={16} /> : <Play size={14} fill="currentColor" />}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-sm font-medium text-slate-900 truncate">{lesson.title}</div>
                                                            <div className="flex items-center gap-3 mt-0.5">
                                                                <span className="text-xs text-slate-500">{lesson.duration || '5'} min</span>
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};