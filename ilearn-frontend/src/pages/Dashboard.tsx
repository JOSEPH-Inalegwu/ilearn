import { useState, useEffect } from "react";
import {
    BookOpen,
    TrendingUp,
    Award,
    Clock,
    Search,
    Target,
    Flame,
    Play,
    ChevronRight,
    Bell,
} from "lucide-react";
import api from "../lib/axios";
import { Sidebar } from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const stats = [
    { label: "Courses Enrolled", value: 8, icon: BookOpen, color: "bg-blue-50 text-blue-600" },
    { label: "Hours Learned", value: "124h", icon: Clock, color: "bg-purple-50 text-purple-600" },
    { label: "Certificates", value: 3, icon: Award, color: "bg-amber-50 text-amber-600" },
    { label: "Avg. Score", value: "91%", icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
];

export const Dashboard = () => {
    const { user } = useAuth();
    const [activeNav, setActiveNav] = useState("Dashboard");
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/dashboard');
                setDashboardData(res.data);
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const statsWithColors = dashboardData ? [
        { label: "Courses Enrolled", value: dashboardData.stats.enrolled_courses, icon: BookOpen, color: "bg-blue-50 text-blue-600" },
        { label: "Hours Learned", value: `${dashboardData.stats.total_minutes_learned}m`, icon: Clock, color: "bg-purple-50 text-purple-600" },
        { label: "Certificates", value: dashboardData.stats.certificates, icon: Award, color: "bg-amber-50 text-amber-600" },
        { label: "Avg. Score", value: `${dashboardData.stats.average_score}%`, icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
    ] : stats;

    const inProgressData = dashboardData?.in_progress || [];
    const streakData = dashboardData?.streak?.current_streak || 0;

    const getProgressColor = (percent: number) => {
        if (percent >= 70) return "bg-emerald-500";
        if (percent >= 40) return "bg-amber-500";
        return "bg-blue-600";
    };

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
                        <h1 className="text-lg font-semibold text-slate-900">Good morning, {user?.name?.split(' ')[0]} 👋</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 border border-transparent focus-within:border-slate-300 focus-within:bg-white transition-all">
                            <Search size={16} className="text-slate-400" />
                            <input className="border-none bg-transparent outline-none text-sm w-32 lg:w-48 text-slate-700 placeholder:text-slate-400" placeholder="Search..." />
                        </div>
                        <button className="relative w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:shadow-md hover:border-slate-300 transition-all">
                            <Bell size={18} className="text-slate-500" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto space-y-8">
                        {inProgressData.length > 0 && (
                            <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                                <p className="text-sm text-blue-700">
                                    You have <span className="font-semibold">{inProgressData.length}</span> course{inProgressData.length > 1 ? 's' : ''} in progress
                                </p>
                            </div>
                        )}

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {statsWithColors.map(({ label, value, icon: Icon, color }) => (
                                <div key={label} className="bg-white rounded-xl p-5 border border-slate-200/60 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
                                            <Icon size={16} />
                                        </div>
                                    </div>
                                    <div className="text-2xl font-bold text-slate-900">{value}</div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <section className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-600" />
                                            <h2 className="text-base font-semibold text-slate-900">Continue Learning</h2>
                                        </div>
                                        <button className="text-sm text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors">
                                            View all <ChevronRight size={14} />
                                        </button>
                                    </div>
                                    <div className="p-4 space-y-3">
                                        {inProgressData.length === 0 ? (
                                            <div className="py-12 text-center text-slate-400">No courses in progress</div>
                                        ) : (
                                            inProgressData.map((c: any) => (
                                                <div key={c.id} className="group flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-md hover:shadow-slate-100 transition-all duration-200 cursor-pointer bg-slate-50/50 hover:bg-white">
                                                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                                                        <img 
                                                            src={`/courses/course_${c.course_id}.jpg`} 
                                                            alt={c.title}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).style.display = 'none';
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="text-sm font-semibold text-slate-900 mb-1 truncate">{c.title}</div>
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className={`h-full rounded-full ${getProgressColor(c.progress_percent)} transition-all duration-500`} style={{ width: `${c.progress_percent}%` }} />
                                                            </div>
                                                            <span className="text-xs font-semibold text-slate-600 w-10 text-right">{c.progress_percent}%</span>
                                                        </div>
                                                    </div>
                                                    <button className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                                                        <Play size={16} fill="currentColor" />
                                                    </button>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </section>
                            </div>

                            <div className="space-y-6">
                                <section className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl p-6 text-white shadow-lg shadow-rose-500/20">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Flame size={20} className="fill-current" />
                                        <span className="text-sm font-medium text-rose-100">Current Streak</span>
                                    </div>
                                    <div className="text-4xl font-bold mb-1">{streakData}</div>
                                    <div className="text-rose-100 text-sm">days in a row</div>
                                </section>

                                <section className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-5">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Target size={18} className="text-slate-400" />
                                        <h3 className="text-sm font-semibold text-slate-900">Today's Goals</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {[
                                            { label: "Complete 1 lesson", done: true },
                                            { label: "Practice coding", done: true },
                                            { label: "Review notes", done: false },
                                        ].map((goal, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${goal.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                                                    {goal.done && <Play size={10} className="text-white fill-current" />}
                                                </div>
                                                <span className={`text-sm ${goal.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{goal.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};