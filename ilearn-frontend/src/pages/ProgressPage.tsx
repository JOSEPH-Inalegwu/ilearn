import { useState, useEffect } from "react";
import { TrendingUp, Clock, Target, Award, ChevronRight, Flame } from "lucide-react";
import { Sidebar } from "../components/Sidebar";

export const ProgressPage = () => {
    const [activeNav, setActiveNav] = useState("Progress");
    const [loading, setLoading] = useState(true);

    const getProgressColor = (percent: number) => {
        if (percent >= 70) return "bg-emerald-500";
        if (percent >= 40) return "bg-amber-500";
        return "bg-blue-600";
    };

    useEffect(() => {
        setLoading(false);
    }, []);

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
                        <h1 className="text-lg font-semibold text-slate-900">Your Progress</h1>
                        <p className="text-sm text-slate-500 hidden sm:block">Track your learning journey</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-5xl mx-auto space-y-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { label: "Overall Progress", value: "78%", icon: TrendingUp, color: "bg-blue-50 text-blue-600" },
                                { label: "Time Spent", value: "124h", icon: Clock, color: "bg-purple-50 text-purple-600" },
                                { label: "Goals Met", value: "12/15", icon: Target, color: "bg-emerald-50 text-emerald-600" },
                                { label: "Achievements", value: "24", icon: Award, color: "bg-amber-50 text-amber-600" },
                            ].map(({ label, value, icon: Icon, color }) => (
                                <div key={label} className="bg-white rounded-xl p-5 border border-slate-200/60 shadow-sm hover:shadow-lg transition-all duration-200">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-medium text-slate-500">{label}</span>
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
                                            <Icon size={16} />
                                        </div>
                                    </div>
                                    <div className="text-2xl font-bold text-slate-900">{value}</div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-100">
                                    <h2 className="text-base font-semibold text-slate-900">Weekly Activity</h2>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-end justify-between gap-2 h-32">
                                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                                            const heights = [65, 80, 45, 90, 70, 30, 55];
                                            return (
                                                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                                                    <div className="w-full bg-slate-100 rounded-t-lg relative" style={{ height: `${heights[i]}%` }}>
                                                        <div className="absolute inset-0 bg-blue-600 rounded-t-lg" />
                                                    </div>
                                                    <span className="text-xs text-slate-500">{day}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-100">
                                    <h2 className="text-base font-semibold text-slate-900">Recent Achievements</h2>
                                </div>
                                <div className="p-4 space-y-3">
                                    {[
                                        { label: "7-Day Streak", desc: "Learned for 7 consecutive days", icon: Flame, color: "bg-rose-50 text-rose-500" },
                                        { label: "Fast Learner", desc: "Completed 5 lessons in one day", icon: TrendingUp, color: "bg-blue-50 text-blue-500" },
                                        { label: "Night Owl", desc: "Studied after 10pm", icon: Clock, color: "bg-purple-50 text-purple-500" },
                                    ].map(({ label, desc, icon: Icon, color }) => (
                                        <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/50 hover:bg-slate-100 transition-colors">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                                                <Icon size={18} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-semibold text-slate-900">{label}</div>
                                                <div className="text-xs text-slate-500">{desc}</div>
                                            </div>
                                            <ChevronRight size={16} className="text-slate-400" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100">
                                <h2 className="text-base font-semibold text-slate-900">Course Progress</h2>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {[
                                    { title: "Full-Stack Web Development", progress: 85 },
                                    { title: "Python for Data Science", progress: 62 },
                                    { title: "UI/UX Design Fundamentals", progress: 90 },
                                    { title: "Machine Learning Basics", progress: 34 },
                                ].map(({ title, progress }) => (
                                    <div key={title} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-slate-900 mb-2">{title}</div>
                                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${getProgressColor(progress)} transition-all duration-500`} style={{ width: `${progress}%` }} />
                                            </div>
                                        </div>
                                        <span className="text-sm font-semibold text-slate-600 w-12 text-right">{progress}%</span>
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