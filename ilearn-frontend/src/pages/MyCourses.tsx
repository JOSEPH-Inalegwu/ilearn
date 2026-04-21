import { useState, useEffect } from "react";
import { Play } from "lucide-react";
import api from "../lib/axios";
import { Sidebar } from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export const MyCourses = () => {
    useAuth();
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeNav, setActiveNav] = useState("My Courses");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/courses/enrolled');
                setCourses(res.data);
            } catch (error) {
                console.error('Failed to fetch courses:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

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
                        <div className="text-[17px] font-bold tracking-[-0.2px]">My Courses</div>
                        <div className="hidden sm:block text-[13px] text-[#6b7280] mt-[2px]">{courses.length} courses enrolled</div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                    {courses.length === 0 ? (
                        <div className="text-center py-12 text-[#6b7280]">No courses enrolled yet.</div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                            {courses.map((course: any) => (
                                <div key={course.id} className="bg-white border border-[#f0f0f0] rounded-[12px] overflow-hidden">
                                    <div className="h-32 bg-[#e5e7eb] flex items-center justify-center">
                                        <img 
                                            src={`/courses/course_${course.id}.jpg`} 
                                            alt={course.title}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                    </div>
                                    <div className="p-4">
                                        <div className="text-[11px] text-[#6b7280] uppercase tracking-[0.5px] mb-1">{course.category || 'General'}</div>
                                        <div className="text-[14px] font-semibold mb-1 line-clamp-2">{course.title}</div>
                                        <div className="text-[12px] text-[#9ca3af] mb-3">{course.instructor_name}</div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="flex-1 h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                                                <div className="h-full bg-[#1a1a1a] rounded-full" style={{ width: `${course.progress_percent}%` }} />
                                            </div>
                                            <span className="text-[11px] font-semibold text-[#6b7280]">{course.progress_percent}%</span>
                                        </div>
                                        <button className="w-full py-2 bg-[#1a1a1a] text-white text-[12px] font-semibold rounded-[8px] hover:opacity-90 flex items-center justify-center gap-2">
                                            <Play size={12} /> Continue
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};