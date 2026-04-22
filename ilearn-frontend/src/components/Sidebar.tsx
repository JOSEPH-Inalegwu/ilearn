import { Link } from "react-router-dom";
import {
    BookOpen,
    LayoutDashboard,
    BarChart2,
    BookMarked,
    Award,
    Settings,
    LogOut,
    Zap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface SidebarProps {
    activeNav: string;
    setActiveNav: (label: string) => void;
}

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "All Courses", path: "/courses" },
    { icon: BarChart2, label: "Progress", path: "/progress" },
    { icon: BookMarked, label: "Saved", path: "/saved" },
    { icon: Award, label: "Certificates", path: "/certificates" },
    { icon: Settings, label: "Settings", path: "/settings" },
];

export const Sidebar = ({ activeNav, setActiveNav }: SidebarProps) => {
    const { user } = useAuth();
    return (
        <aside className="hidden md:flex w-[220px] bg-[#fdfdfd] border-r border-[#e5e7eb] flex-col p-6 shrink-0 h-screen sticky top-0">
            <div className="flex items-center gap-2 mb-7 pl-1">
                <div className="w-[26px] h-[26px] bg-[#1a1a1a] rounded-[7px] flex items-center justify-center">
                    <Zap size={16} className="text-white" />
                </div>
                <span className="text-lg font-bold">ilearn</span>
            </div>

            <div className="flex items-center gap-2.5 p-2.5 bg-[#fdfdfd] rounded-[10px] mb-3">
                <div className="w-[34px] h-[34px] bg-[#1a1a1a] text-white rounded-[10px] flex items-center justify-center text-[11px] font-bold shrink-0">
                    {user?.name?.charAt(0)}
                </div>
                <div>
                    <div className="text-[13px] font-semibold leading-[1.2]">{user?.name}</div>
                    <div className="text-[11px] text-[#9ca3af] mt-[1px]">
                        {user?.role === 'instructor' ? 'Instructor' : 'Full-Stack Learner'}
                    </div>
                </div>
            </div>

            <nav className="flex flex-col gap-0.5 flex-1">
                {navItems.map(({ icon: Icon, label, path }) => (
                    <Link
                        key={label}
                        to={path}
                        onClick={() => setActiveNav(label)}
                        className={`flex items-center gap-2.5 p-[8px_10px] rounded-[8px] text-[13px] border-none bg-transparent cursor-pointer transition-[background] ${
                            activeNav === label ? 'bg-[#f3f4f6] font-semibold' : 'text-[#9ca3af]'
                        }`}
                    >
                        <Icon
                            size={16}
                            strokeWidth={activeNav === label ? 2.5 : 2}
                            className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'}
                        />
                        <span className={activeNav === label ? 'text-[#1a1a1a]' : 'text-[#9ca3af]'}>
                            {label}
                        </span>
                    </Link>
                ))}
            </nav>

            <button className="flex items-center gap-2 p-[8px_10px] border-none bg-transparent cursor-pointer mt-2 text-[#9ca3af] text-[13px]">
                <LogOut size={15} /> Log out
            </button>
        </aside>
    );
};