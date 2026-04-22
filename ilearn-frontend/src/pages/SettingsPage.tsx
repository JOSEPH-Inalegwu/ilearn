import { useState } from "react";
import { Bell, Save, User, Lock, Eye, EyeOff, Shield, Check } from "lucide-react";
import { Sidebar } from "../components/Sidebar";

export const SettingsPage = () => {
    const [activeNav, setActiveNav] = useState("Settings");
    const [showPassword, setShowPassword] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-['DM_Sans',sans-serif] text-slate-900 flex">
            <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

            <main className="flex-1 flex flex-col w-full overflow-hidden">
                <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white border-b border-slate-200/60 shadow-sm">
                    <h1 className="text-lg font-semibold text-slate-900">Settings</h1>
                    <button className="relative w-10 h-10 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:shadow-md hover:border-slate-300 transition-all">
                        <Bell size={18} className="text-slate-500" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-3xl mx-auto space-y-6">
                        <section className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                                        <User size={20} className="text-blue-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">Profile Information</h2>
                                        <p className="text-sm text-slate-500">Update your personal details</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 space-y-5">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                        T
                                    </div>
                                    <div>
                                        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                                            Change Photo
                                        </button>
                                        <p className="text-xs text-slate-500 mt-2">JPG, PNG. Max 2MB</p>
                                    </div>
                                </div>
                                
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                        <input 
                                            type="text" 
                                            defaultValue="Test User"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                        <input 
                                            type="email" 
                                            defaultValue="test@example.com"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" 
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                                        <Lock size={20} className="text-purple-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">Security</h2>
                                        <p className="text-sm text-slate-500">Manage your password and security settings</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Current Password</label>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            placeholder="Enter current password"
                                            className="w-full px-4 py-2.5 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" 
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
                                        <input 
                                            type="password" 
                                            placeholder="Enter new password"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
                                        <input 
                                            type="password" 
                                            placeholder="Confirm new password"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all" 
                                        />
                                    </div>
                                </div>
                                <button className="flex items-center gap-2 text-sm text-purple-600 font-medium hover:text-purple-700 transition-colors">
                                    <Shield size={16} />
                                    Enable Two-Factor Authentication
                                </button>
                            </div>
                        </section>

                        <div className="flex items-center justify-end gap-4">
                            <button className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                                Cancel
                            </button>
                            <button 
                                onClick={handleSave}
                                className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 active:bg-blue-800 flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
                            >
                                {saved ? <Check size={16} /> : <Save size={16} />}
                                {saved ? 'Saved!' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};