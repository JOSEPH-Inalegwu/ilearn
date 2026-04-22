import { useState } from "react";
import { Award, Download, Share2, Calendar } from "lucide-react";
import { Sidebar } from "../components/Sidebar";

export const CertificatesPage = () => {
    const [activeNav, setActiveNav] = useState("Certificates");

    const certificates = [
        { id: 1, title: "Full-Stack Web Development", date: "March 2026", status: "earned" },
        { id: 2, title: "Python for Data Science", date: "January 2026", status: "earned" },
        { id: 3, title: "UI/UX Design Fundamentals", date: "Pending", status: "in_progress" },
    ];

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

            <main className="flex-1 flex flex-col w-full overflow-hidden">
                <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white border-b border-slate-200/60 shadow-sm">
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900">Certificates</h1>
                        <p className="text-sm text-slate-500 hidden sm:block">{certificates.filter(c => c.status === 'earned').length} earned</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg shadow-amber-500/20">
                            <div className="flex items-center gap-3 mb-4">
                                <Award size={24} className="fill-current" />
                                <span className="text-sm font-medium text-amber-100">Your Achievements</span>
                            </div>
                            <div className="text-4xl font-bold">{certificates.filter(c => c.status === 'earned').length}</div>
                            <div className="text-amber-100 text-sm mt-1">certificates earned</div>
                        </div>

                        {certificates.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-12 text-center">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Award size={24} className="text-slate-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">No certificates yet</h3>
                                <p className="text-slate-500">Complete courses to earn certificates</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {certificates.map((cert) => (
                                    <div key={cert.id} className={`bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden ${cert.status === 'in_progress' ? 'opacity-60' : ''}`}>
                                        <div className="flex items-center gap-4 px-6 py-5">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${cert.status === 'earned' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                                                <Award size={22} className={cert.status === 'earned' ? 'fill-current' : ''} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-semibold text-slate-900">{cert.title}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Calendar size={12} className="text-slate-400" />
                                                    <span className="text-xs text-slate-500">{cert.date}</span>
                                                </div>
                                            </div>
                                            {cert.status === 'earned' ? (
                                                <div className="flex items-center gap-2">
                                                    <button className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                                                        <Share2 size={16} className="text-slate-500" />
                                                    </button>
                                                    <button className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                                                        <Download size={16} className="text-white" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-500">
                                                    {cert.date}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};