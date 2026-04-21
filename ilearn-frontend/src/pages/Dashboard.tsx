import { BookOpen, BarChart3, Clock, LayoutDashboard, Settings, User, LogOut, ChevronRight, PlayCircle } from "lucide-react";

export const Dashboard = () => {
    const navItems = [
        { name: "Overview", icon: LayoutDashboard },
        { name: "My Courses", icon: BookOpen },
        { name: "Profile", icon: User },
        { name: "Settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-10">
                        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">ilearn</span>
                    </div>
                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <a key={item.name} href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-all">
                                <item.icon className="w-5 h-5" />
                                {item.name}
                            </a>
                        ))}
                    </nav>
                </div>
                <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-red-600">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </aside>

            {/* Main Area */}
            <main className="flex-1 p-8">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Welcome back, Student</p>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Current Module */}
                    <div className="xl:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <BarChart3 className="text-emerald-600" /> Continue Learning
                        </h2>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Introduction to Data Science</h3>
                        <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
                            <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                            <span className="font-medium text-slate-700">Next: Linear Regression Explained</span>
                            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 flex items-center gap-2">
                                Start <PlayCircle className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Clock className="text-emerald-600" /> Recent
                        </h2>
                        <ul className="space-y-4">
                            {['Python Basics', 'Statistics 101', 'Data Cleaning'].map((item, i) => (
                                <li key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm font-medium text-slate-700">
                                    {item} <ChevronRight className="w-4 h-4" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
};