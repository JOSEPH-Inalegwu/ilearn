import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    BookOpen,
    LayoutDashboard,
    TrendingUp,
    Award,
    Clock,
    Search,
    Bell,
    ChevronRight,
    Play,
    Star,
    Flame,
    CheckCircle2,
    Circle,
    BarChart2,
    Settings,
    LogOut,
    BookMarked,
    Zap,
} from "lucide-react";
import api from "../lib/axios";

const stats = [
    { label: "Courses Enrolled", value: 8, icon: BookOpen },
    { label: "Hours Learned", value: "124h", icon: Clock },
    { label: "Certificates", value: 3, icon: Award },
    { label: "Avg. Score", value: "91%", icon: TrendingUp },
];

const goals = [
    { label: "Complete React course", done: false },
    { label: "Finish Node.js Module 5", done: true },
    { label: "Take quiz on APIs", done: true },
    { label: "Practice 3 coding exercises", done: false },
];

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "My Courses", path: "/courses" },
    { icon: BarChart2, label: "Progress", path: "/progress" },
    { icon: BookMarked, label: "Saved", path: "/saved" },
    { icon: Award, label: "Certificates", path: "/certificates" },
    { icon: Settings, label: "Settings", path: "/settings" },
];

export const Dashboard = () => {
    const [activeNav, setActiveNav] = useState("Dashboard");
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [recommendedCourses, setRecommendedCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [completingLesson, setCompletingLesson] = useState<number | null>(null);
    const [user, setUser] = useState<any>(null);
    const completedGoals = goals.filter((g) => g.done).length;

    const refreshDashboard = async () => {
        const res = await api.get('/dashboard');
        setDashboardData(res.data);
    };

    const handleResume = async (lessonId: number) => {
        if (!lessonId) return;
        setCompletingLesson(lessonId);
        try {
            await api.post(`/lessons/${lessonId}/complete`);
            await refreshDashboard();
        } catch (error) {
            console.error('Failed to complete lesson:', error);
        } finally {
            setCompletingLesson(null);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dashboardRes, recommendedRes, userRes] = await Promise.all([
                    api.get('/dashboard'),
                    api.get('/courses/recommended'),
                    api.get('/user'),
                ]);
                setDashboardData(dashboardRes.data);
                setRecommendedCourses(recommendedRes.data);
                setUser(userRes.data);
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const statsData = dashboardData ? [
        { label: "Courses Enrolled", value: dashboardData.stats.enrolled_courses, icon: BookOpen },
        { label: "Hours Learned", value: `${dashboardData.stats.total_minutes_learned}m`, icon: Clock },
        { label: "Certificates", value: dashboardData.stats.certificates, icon: Award },
        { label: "Avg. Score", value: `${dashboardData.stats.average_score}%`, icon: TrendingUp },
    ] : stats;

    const inProgressData = dashboardData?.in_progress || [];
    const streakData = dashboardData?.streak?.current_streak || 0;

    if (loading) {
        return (
            <div className="flex h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] overflow-hidden items-center justify-center">
                <div className="text-[14px] text-[#6b7280]">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] flex">
            <aside className="hidden md:flex w-[220px] bg-[#fdfdfd] border-r border-[#e5e7eb] flex-col p-6 shrink-0">
                <div className="flex items-center gap-2 mb-7 pl-1">
                    <div className="w-[26px] h-[26px] bg-[#1a1a1a] rounded-[7px] flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                    </div>
                    <span className="text-lg font-bold">ilearn</span>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 bg-[#fdfdfd] rounded-[10px] mb-3">
                    <div className="w-[34px] h-[34px] bg-[#1a1a1a] text-white rounded-[10px] flex items-center justify-center text-[11px] font-bold shrink-0">{user?.name?.charAt(0)}</div>
                    <div>
                        <div className="text-[13px] font-semibold leading-[1.2]">{user?.name}</div>
                        <div className="text-[11px] text-[#9ca3af] mt-[1px]">{user?.role === 'instructor' ? 'Instructor' : 'Full-Stack Learner'}</div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 bg-[#fff7ed] rounded-[8px] p-[6px_10px] mb-5">
                    <Flame size={14} className="text-[#f97316]" />
                    <span className="text-[11px] text-[#ea580c] font-medium">{streakData}-day streak</span>
                </div>

                <nav className="flex flex-col gap-0.5 flex-1">
                    {navItems.map(({ icon: Icon, label, path }) => (
                        <Link key={label} to={path} onClick={() => setActiveNav(label)} className={`flex items-center gap-2.5 p-[8px_10px] rounded-[8px] text-[13px] border-none bg-transparent cursor-pointer transition-[background] ${activeNav === label ? 'bg-[#f3f4f6] font-semibold' : 'text-[#9ca3af]'}`}>
                            <Icon size={16} strokeWidth={activeNav === label ? 2.5 : 2} className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'} />
                            <span className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'}>{label}</span>
                        </Link>
                    ))}
                </nav>

                <button className="flex items-center gap-2 p-[8px_10px] border-none bg-transparent cursor-pointer mt-2 text-[#9ca3af] text-[13px]">
                    <LogOut size={15} /> Log out
                </button>
            </aside>

            <main className="flex-1 flex flex-col w-full overflow-x-hidden">
                <header className="flex items-center justify-between p-[20px_28px] bg-[#fdfdfd] border-b border-[#f0f0f0]">
                    <div>
                        <div className="text-[17px] font-bold tracking-[-0.2px]">Good morning, {user?.name?.split(' ')[0]} 👋</div>
                        <div className="hidden sm:block text-[13px] text-[#6b7280] mt-[2px]">You have 3 lessons to continue today.</div>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <div className="hidden sm:flex items-center gap-1.5 bg-[#f3f4f6] border-[1.5px] border-transparent rounded-[10px] p-[7px_12px] focus-within:border-[#1a1a1a]">
                            <Search size={14} className="text-[#9ca3af]" />
                            <input className="border-none bg-transparent outline-none text-[13px] w-[120px] lg:w-[160px]" placeholder="Search..." />
                        </div>
                        <button className="w-[36px] h-[36px] border border-[#e5e7eb] rounded-[10px] bg-[#fdfdfd] flex items-center justify-center">
                            <Bell size={17} className="text-[#6b7280]" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {statsData.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[12px] p-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[11px] text-[#9ca3af]">{label}</span>
                                    <div className="hidden sm:flex w-6 h-6 bg-[#f3f4f6] rounded-[6px] items-center justify-center">
                                        <Icon size={12} className="text-[#6b7280]" />
                                    </div>
                                </div>
                                <div className="text-xl md:text-2xl font-bold tracking-[-0.5px]">{value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col xl:flex-row gap-6 flex-1">
                        <div className="flex-1 flex flex-col gap-6 w-full">
                            <section className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-5">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-[14px] font-bold">Continue Learning</span>
                                    <button className="text-[12px] text-[#6b7280]">View all</button>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {inProgressData.map((c: any) => (
                                        <div key={c.id} className="flex flex-col sm:flex-row gap-4 p-4 bg-[#fdfdfd] rounded-[10px] border border-[#e5e7eb]">
                                            <div className="w-16 h-16 rounded-[8px] shrink-0 flex items-center justify-center overflow-hidden bg-[#e5e7eb]">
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
                                                <div className="text-[12px] font-semibold mb-1 truncate">{c.title}</div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="flex-1 h-[5px] bg-[#e5e7eb] rounded-full overflow-hidden"><div className="h-full bg-[#1a1a1a] rounded-full" style={{ width: `${c.progress_percent}%` }} /></div>
                                                    <span className="text-[10px] font-semibold text-[#6b7280]">{c.progress_percent}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                        <div className="w-full xl:w-[280px] flex flex-col gap-6">
                            <div className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-5">
                                <span className="text-[13px] font-bold block mb-4">Today's Goals</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};