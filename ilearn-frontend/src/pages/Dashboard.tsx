import { useState } from "react";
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

const user = { name: "Adaeze Okafor", avatar: "AO", role: "Full-Stack Learner", streak: 14 };
const stats = [
    { label: "Courses Enrolled", value: 8, icon: BookOpen },
    { label: "Hours Learned", value: "124h", icon: Clock },
    { label: "Certificates", value: 3, icon: Award },
    { label: "Avg. Score", value: "91%", icon: TrendingUp },
];

const inProgress = [
    { id: 1, title: "React & TypeScript Mastery", instructor: "Sarah Chen", progress: 68, nextLesson: "Advanced Hooks Patterns", duration: "12m", category: "Frontend", rating: 4.9, thumbnail: "RT", color: "#e8f4fd" },
    { id: 2, title: "Node.js Microservices", instructor: "James Osei", progress: 41, nextLesson: "Docker Containerization", duration: "18m", category: "Backend", rating: 4.7, thumbnail: "NM", color: "#f0fdf4" },
    { id: 3, title: "UI/UX Design Fundamentals", instructor: "Priya Sharma", progress: 85, nextLesson: "Usability Testing", duration: "9m", category: "Design", rating: 4.8, thumbnail: "UX", color: "#fef9e7" },
];

const goals = [
    { label: "Complete React course", done: false },
    { label: "Finish Node.js Module 5", done: true },
    { label: "Take quiz on APIs", done: true },
    { label: "Practice 3 coding exercises", done: false },
];

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: BookOpen, label: "My Courses" },
    { icon: BarChart2, label: "Progress" },
    { icon: BookMarked, label: "Saved" },
    { icon: Award, label: "Certificates" },
    { icon: Settings, label: "Settings" },
];

export const Dashboard = () => {
    const [activeNav, setActiveNav] = useState("Dashboard");
    const completedGoals = goals.filter((g) => g.done).length;

    return (
        <div className="flex h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] overflow-hidden">
            <aside className="w-[220px] bg-[#fdfdfd] border-r border-[#e5e7eb] flex flex-col p-6 shrink-0">
                <div className="flex items-center gap-2 mb-7 pl-1">
                    <div className="w-[26px] h-[26px] bg-[#1a1a1a] rounded-[7px] flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                    </div>
                    <span className="text-lg font-bold">ilearn</span>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 bg-[#fdfdfd] rounded-[10px] mb-3">
                    <div className="w-[34px] h-[34px] bg-[#1a1a1a] text-white rounded-[10px] flex items-center justify-center text-[11px] font-bold shrink-0">{user.avatar}</div>
                    <div>
                        <div className="text-[13px] font-semibold leading-[1.2]">{user.name}</div>
                        <div className="text-[11px] text-[#9ca3af] mt-[1px]">{user.role}</div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 bg-[#fff7ed] rounded-[8px] p-[6px_10px] mb-5">
                    <Flame size={14} className="text-[#f97316]" />
                    <span className="text-[11px] text-[#ea580c] font-medium">{user.streak}-day streak — keep going!</span>
                </div>

                <nav className="flex flex-col gap-0.5 flex-1">
                    {navItems.map(({ icon: Icon, label }) => (
                        <button key={label} onClick={() => setActiveNav(label)} className={`flex items-center gap-2.5 p-[8px_10px] rounded-[8px] text-[13px] border-none bg-transparent cursor-pointer transition-[background] ${activeNav === label ? 'bg-[#f3f4f6] font-semibold' : 'text-[#9ca3af]'}`}>
                            <Icon size={16} strokeWidth={activeNav === label ? 2.5 : 2} className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'} />
                            <span className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'}>{label}</span>
                        </button>
                    ))}
                </nav>

                <button className="flex items-center gap-2 p-[8px_10px] border-none bg-transparent cursor-pointer mt-2 text-[#9ca3af] text-[13px]">
                    <LogOut size={15} /> Log out
                </button>
            </aside>

            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="flex items-center justify-between p-[20px_28px] bg-[#fdfdfd] border-b border-[#f0f0f0]">
                    <div>
                        <div className="text-[17px] font-bold tracking-[-0.2px]">Good morning, Adaeze 👋</div>
                        <div className="text-[13px] text-[#6b7280] mt-[2px]">You have 3 lessons to continue today.</div>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <div className="flex items-center gap-1.5 bg-[#f3f4f6] border-[1.5px] border-transparent rounded-[10px] p-[7px_12px] focus-within:border-[#1a1a1a] focus-within:bg-[#fdfdfd]">
                            <Search size={14} className="text-[#9ca3af]" />
                            <input className="border-none bg-transparent outline-none text-[13px] text-[#1a1a1a] w-[160px]" placeholder="Search courses..." />
                        </div>
                        <button className="relative w-[36px] h-[36px] border border-[#e5e7eb] rounded-[10px] bg-[#fdfdfd] flex items-center justify-center cursor-pointer">
                            <Bell size={17} className="text-[#6b7280]" />
                            <span className="absolute top-2 right-2 w-[7px] h-[7px] bg-[#ef4444] rounded-[50%] border-[1.5px] border-white" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-[24px_28px] flex flex-col gap-5">
                    <div className="grid grid-cols-4 gap-3">
                        {stats.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[12px] p-[16px_18px]">
                                <div className="flex justify-between items-center mb-2.5">
                                    <span className="text-[12px] text-[#9ca3af]">{label}</span>
                                    <div className="w-[26px] h-[26px] bg-[#f3f4f6] rounded-[7px] flex items-center justify-center">
                                        <Icon size={14} className="text-[#6b7280]" />
                                    </div>
                                </div>
                                <div className="text-[24px] font-bold tracking-[-0.5px]">{value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-5 flex-1">
                        <div className="flex-1 flex flex-col gap-5">
                            <section className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-[18px]">
                                <div className="flex justify-between items-center mb-3.5">
                                    <span className="text-[14px] font-bold">Continue Learning</span>
                                    <button className="flex items-center gap-[2px] text-[12px] text-[#6b7280] border-none bg-transparent cursor-pointer">View all <ChevronRight size={13} /></button>
                                </div>
                                <div className="flex flex-col gap-3.5">
                                    {inProgress.map((c) => (
                                        <div key={c.id} className="flex gap-3.5 p-3.5 bg-[#fdfdfd] rounded-[10px] border border-[#e5e7eb]">
                                            <div className="w-[54px] h-[54px] rounded-[10px] flex items-center justify-center shrink-0" style={{ background: c.color }}><span className="text-[13px] font-bold">{c.thumbnail}</span></div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between mb-[3px]">
                                                    <span className="text-[10px] font-semibold text-[#6b7280] uppercase tracking-[0.5px]">{c.category}</span>
                                                    <span className="flex items-center gap-[3px] text-[11px] text-[#6b7280]"><Star size={11} className="text-[#f59e0b] fill-[#f59e0b]" /> {c.rating}</span>
                                                </div>
                                                <div className="text-[13px] font-semibold mb-[2px]">{c.title}</div>
                                                <div className="text-[11px] text-[#9ca3af] mb-2">{c.instructor}</div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="flex-1 h-[5px] bg-[#e5e7eb] rounded-[10px] overflow-hidden"><div className="h-full bg-[#1a1a1a] rounded-[10px]" style={{ width: `${c.progress}%` }} /></div>
                                                    <span className="text-[11px] font-semibold text-[#6b7280]">{c.progress}%</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-1 text-[11px] text-[#6b7280]"><Play size={10} className="fill-[#6b7280]" /> <span>{c.nextLesson}</span></div>
                                                    <button className="text-[11px] font-semibold text-[#1a1a1a] bg-[#f3f4f6] border-none rounded-[6px] p-[4px_10px] cursor-pointer">Resume · {c.duration}</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="w-[260px] flex flex-col gap-3.5">
                            <div className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-4">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-[13px] font-bold">Today's Goals</span>
                                    <span className="text-[11px] font-bold bg-[#f3f4f6] p-[2px_8px] rounded-[20px] text-[#6b7280]">{completedGoals}/{goals.length}</span>
                                </div>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="flex-1 h-[5px] bg-[#e5e7eb] rounded-[10px] overflow-hidden"><div className="h-full bg-[#22c55e] rounded-[10px]" style={{ width: `${(completedGoals / goals.length) * 100}%` }} /></div>
                                    <span className="text-[11px] font-semibold text-[#22c55e]">{Math.round((completedGoals / goals.length) * 100)}%</span>
                                </div>
                                <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                                    {goals.map((goal, i) => (
                                        <li key={i} className="flex items-center gap-2 text-[12px] text-[#374151]">
                                            {goal.done ? <CheckCircle2 size={16} className="text-[#22c55e] fill-[#dcfce7]" /> : <Circle size={16} className="text-[#d1d5db]" />}
                                            <span className={goal.done ? "line-through text-[#9ca3af]" : ""}>{goal.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};