import { useState } from "react";
import { BookOpen, LayoutDashboard, Settings, User, LogOut, Search, Bell, Zap, Save } from "lucide-react";

export const SettingsPage = () => {
    const [activeNav, setActiveNav] = useState("Settings");

    const navItems = [
        { icon: LayoutDashboard, label: "Dashboard" },
        { icon: BookOpen, label: "My Courses" },
        { icon: User, label: "Profile" },
        { icon: Settings, label: "Settings" },
    ];

    return (
        <div className="min-h-screen bg-[#fdfdfd] font-['DM_Sans',sans-serif] text-[#1a1a1a] flex">
            {/* Sidebar */}
            <aside className="hidden md:flex w-[220px] bg-[#fdfdfd] border-r border-[#e5e7eb] flex-col p-6 shrink-0">
                <div className="flex items-center gap-2 mb-7 pl-1">
                    <div className="w-[26px] h-[26px] bg-[#1a1a1a] rounded-[7px] flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                    </div>
                    <span className="text-lg font-bold">ilearn</span>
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

            {/* Main Content */}
            <main className="flex-1 flex flex-col w-full overflow-x-hidden">
                <header className="flex items-center justify-between p-[20px_28px] bg-[#fdfdfd] border-b border-[#f0f0f0]">
                    <h1 className="text-[17px] font-bold">Settings</h1>
                    <div className="flex items-center gap-2.5">
                        <button className="w-[36px] h-[36px] border border-[#e5e7eb] rounded-[10px] bg-[#fdfdfd] flex items-center justify-center">
                            <Bell size={17} className="text-[#6b7280]" />
                        </button>
                    </div>
                </header>

                <div className="p-8 max-w-3xl">
                    <section className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-6 mb-6">
                        <h2 className="text-lg font-bold mb-6">Profile Settings</h2>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-2">Full Name</label>
                                <input className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" defaultValue="Adaeze Okafor" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-2">Email</label>
                                <input className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" defaultValue="adaeze@example.com" />
                            </div>
                        </div>
                    </section>

                    <section className="bg-[#fdfdfd] border border-[#e5e7eb] rounded-[14px] p-6">
                        <h2 className="text-lg font-bold mb-6">Notifications</h2>
                        <div className="flex items-center justify-between py-3 border-b border-slate-100">
                            <span className="text-sm">Email updates</span>
                            <div className="w-10 h-6 bg-emerald-600 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                        <div className="flex items-center justify-between py-3">
                            <span className="text-sm">Push notifications</span>
                            <div className="w-10 h-6 bg-slate-200 rounded-full relative"><div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                    </section>

                    <button className="mt-8 bg-[#1a1a1a] text-white px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:opacity-90">
                        <Save size={16} /> Save Changes
                    </button>
                </div>
            </main>
        </div>
    );
};