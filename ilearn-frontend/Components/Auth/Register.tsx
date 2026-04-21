"use client";
import React, { useState } from "react";
import axios from "axios";
import { BookOpen, User, Mail, Lock, ArrowRight } from "lucide-react";

const SignupPage: React.FC = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"student" | "instructor">("student");
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

    const validateForm = () => {
        const newErrors: { name?: string; email?: string; password?: string } = {};
        
        if (!fullName.trim()) {
            newErrors.name = "Full name is required";
        }
        
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address";
        }
        
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        
        if (!validateForm()) return;
        
        setIsLoading(true);

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/register", {
                name: fullName,
                email,
                password,
                role,
            });

            const token = response.data.access_token;
            localStorage.setItem("token", token);

            window.location.href = "/dashboard";
        } catch (error: any) {
            const message = error.response?.data?.message || "Registration failed. Please try again.";
            if (error.response?.data?.errors?.email) {
                setErrors({ email: error.response.data.errors.email[0] });
            } else {
                setErrors({ password: message });
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogin = () => window.location.href = "/login";

    return (
        <div className="min-h-screen flex bg-emerald-50 w-full">
            <main className="flex-grow flex items-center justify-center w-full p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-100 blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-green-100 blur-[120px]"></div>
                </div>

                <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl shadow-emerald-200/50 overflow-hidden flex flex-col lg:flex-row">
                    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 p-12 flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full"></div>
                            <div className="absolute bottom-20 right-20 w-60 h-60 border border-white rounded-full"></div>
                            <div className="absolute top-1/2 left-1/2 w-80 h-80 border border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        </div>
                        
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

                        <div className="relative z-10 mt-16">
                            <div className="flex gap-8">
                                <div>
                                    <div className="text-3xl font-bold text-white">50K+</div>
                                    <div className="text-emerald-300 text-sm">Active Learners</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-white">1,200+</div>
                                    <div className="text-emerald-300 text-sm">Courses</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-white">200+</div>
                                    <div className="text-emerald-300 text-sm">Universities</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 p-10 md:p-16">
                        <div className="lg:hidden flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-xl flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-slate-900">ilearn</span>
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Create Account</h2>
                        <p className="text-slate-500 mb-8">Join thousands of learners worldwide</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input 
                                        type="text" 
                                        placeholder="John Doe" 
                                        value={fullName} 
                                        onChange={(e) => { setFullName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: undefined })); }}
                                        className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border rounded-xl transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.name ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
                                        required 
                                    />
                                </div>
                                {errors.name && <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input 
                                        type="email" 
                                        placeholder="name@university.edu" 
                                        value={email} 
                                        onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: undefined })); }}
                                        className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border rounded-xl transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.email ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
                                        required 
                                    />
                                </div>
                                {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input 
                                        type="password" 
                                        placeholder="••••••••" 
                                        value={password} 
                                        onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(prev => ({ ...prev, password: undefined })); }}
                                        className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border rounded-xl transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.password ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
                                        required 
                                    />
                                </div>
                                {errors.password && <p className="mt-1.5 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-3">I am a</label>
                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setRole("student")}
                                        className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${
                                            role === "student" 
                                            ? "border-emerald-600 bg-emerald-50 text-emerald-700" 
                                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                                        }`}
                                    >
                                        Student
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole("instructor")}
                                        className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${
                                            role === "instructor" 
                                            ? "border-emerald-600 bg-emerald-50 text-emerald-700" 
                                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                                        }`}
                                    >
                                        Instructor
                                    </button>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-emerald-600/25 active:scale-[0.98] flex items-center justify-center gap-2 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? "Creating Account..." : "Create Account"}
                                {!isLoading && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-slate-500">Already have an account? <button onClick={handleLogin} className="text-emerald-600 font-semibold hover:underline ml-1">Sign in</button></p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SignupPage;