import React, { useState } from "react";
import { BookOpen, User, Mail, Lock, ArrowRight } from "lucide-react";

const SignupPage: React.FC = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Signup attempted with:", { fullName, email, password });
    };

    return (
        <div className="min-h-screen flex bg-emerald-50 w-full">
            <main className="flex-grow flex items-center justify-center w-full px-6 py-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-100 blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-green-100 blur-[120px]"></div>
                </div>

                <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl shadow-emerald-200/50 overflow-hidden flex flex-col lg:flex-row">
                    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 p-12 flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-16">
                                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <BookOpen className="w-7 h-7 text-white" />
                                </div>
                                <span className="text-2xl font-bold text-white">ilearn</span>
                            </div>
                            <h1 className="text-4xl font-bold text-white leading-tight mb-6">
                                Join Our<br/>Academic Community
                            </h1>
                            <p className="text-emerald-200 text-lg leading-relaxed max-w-md">
                                Start your journey today and gain access to thousands of courses.
                            </p>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 p-10 md:p-16">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8">Create Account</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input type="text" placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none" required />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input type="email" placeholder="name@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none" required />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none" required />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2">
                                Sign Up <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SignupPage;