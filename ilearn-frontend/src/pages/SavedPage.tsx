import { useState } from "react";
import { Search, Bookmark, Clock, ChevronRight, BookmarkX } from "lucide-react";
import { Sidebar } from "../components/Sidebar";

export const SavedPage = () => {
    const [activeNav, setActiveNav] = useState("Saved");
    const [searchQuery, setSearchQuery] = useState("");

    const savedItems = [
        { id: 1, title: "Understanding React Hooks", type: "lesson", course: "React Mastery", time: "15 min", savedAt: "2 days ago" },
        { id: 2, title: "CSS Grid vs Flexbox", type: "article", course: "Modern CSS", time: "10 min", savedAt: "1 week ago" },
        { id: 3, title: "Python Data Types", type: "lesson", course: "Python Fundamentals", time: "20 min", savedAt: "2 weeks ago" },
    ];

    const filtered = savedItems.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.course?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

            <main className="flex-1 flex flex-col w-full overflow-hidden">
                <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white border-b border-slate-200/60 shadow-sm">
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900">Saved</h1>
                        <p className="text-sm text-slate-500 hidden sm:block">{savedItems.length} items saved</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="relative w-full sm:w-80">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search saved items..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                        </div>

                        {filtered.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-12 text-center">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <BookmarkX size={24} className="text-slate-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">No saved items</h3>
                                <p className="text-slate-500">Bookmark lessons and courses to access them later</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                                <div className="divide-y divide-slate-100">
                                    {filtered.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors cursor-pointer">
                                            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                                                <Bookmark size={18} className="text-blue-600" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span className="text-xs text-slate-500">{item.course}</span>
                                                    <span className="text-slate-300">·</span>
                                                    <div className="flex items-center gap-1 text-xs text-slate-500">
                                                        <Clock size={11} />
                                                        <span>{item.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs text-slate-400">{item.savedAt}</span>
                                                <ChevronRight size={16} className="text-slate-400" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};