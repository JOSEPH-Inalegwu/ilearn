import { useState, useEffect } from "react";
import {
    BookOpen,
    TrendingUp,
    Award,
    Clock,
    Search,
    Bell,
} from "lucide-react";
import api from "../lib/axios";
import { Sidebar } from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const stats = [
    { label: "Courses Enrolled", value: 8, icon: BookOpen },
    { label: "Hours Learned", value: "124h", icon: Clock },
    { label: "Certificates", value: 3, icon: Award },
    { label: "Avg. Score", value: "91%", icon: TrendingUp },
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

    const statsData = dashboardData ? [
        { label: "Courses Enrolled", value: dashboardData.stats.enrolled_courses, icon: BookOpen },
        { label: "Hours Learned", value: `${dashboardData.stats.total_minutes_learned}m`, icon: Clock },
        { label: "Certificates", value: dashboardData.stats.certificates, icon: Award },
        { label: "Avg. Score", value: `${dashboardData.stats.average_score}%`, icon: TrendingUp },
    ] : stats;

    const inProgressData = dashboardData?.in_progress || [];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] flex">
                <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-[14px] text-[#6b7280]">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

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