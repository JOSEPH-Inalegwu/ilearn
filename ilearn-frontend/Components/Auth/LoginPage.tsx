"use client";
import React, { useState } from "react";
import axios from "axios";
import { BookOpen, Mail, Lock, ArrowRight } from "lucide-react";

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const validateForm = () => {
        const newErrors: { email?: string; password?: string } = {};
        
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address";
        }
        
        if (!password) {
            newErrors.password = "Password is required";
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
            const response = await axios.post("http://127.0.0.1:8000/api/login", {
                email,
                password,
            });

            const token = response.data.access_token;
            localStorage.setItem("token", token);

            window.location.href = "/dashboard";
        } catch (error: any) {
            const message = error.response?.data?.message || "Invalid credentials. Please try again.";
            setErrors({ password: message });
        } finally {
            setIsLoading(false);
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (errors.password) setErrors(prev => ({ ...prev, password: undefined }));
    };

    const handleGoogleLogin = () => console.log("Google login clicked");
    const handleLinkedInLogin = () => console.log("LinkedIn login clicked");
    const handleForgotPassword = () => console.log("Forgot password clicked");
    const handleSignUp = () => console.log("Sign up clicked");

    return (
        <div className="min-h-screen flex bg-emerald-50 w-full">
            <main className="flex-grow flex items-center justify-center w-full px-6 py-12 relative overflow-hidden">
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
                                Embark on Your<br/>Academic Journey
                            </h1>
                            <p className="text-emerald-200 text-lg leading-relaxed max-w-md">
                                Access world-class educational resources, connect with leading academics, and unlock your full potential.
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

                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">
                                Welcome back
                            </h2>
                            <p className="text-slate-500">
                                Enter your credentials to access your account
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="name@university.edu"
                                        required
                                        value={email}
                                        onChange={handleEmailChange}
                                        className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border rounded-xl transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.email ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
                                    />
                                </div>
                                {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label htmlFor="password" className="block text-sm font-semibold text-slate-700">Password</label>
                                    <button type="button" onClick={handleForgotPassword} className="text-sm font-medium text-emerald-600 hover:underline">Forgot password?</button>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        required
                                        value={password}
                                        onChange={handlePasswordChange}
                                        className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border rounded-xl transition-all outline-none text-slate-900 placeholder:text-slate-400 ${errors.password ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
                                    />
                                </div>
                                {errors.password && <p className="mt-1.5 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-emerald-600/25 active:scale-[0.98] flex items-center justify-center gap-2 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? "Signing In..." : "Sign In"}
                                {!isLoading && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </form>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-slate-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-3 px-4 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-xl transition-all">
                                <img alt="Google logo" className="w-5 h-5" src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" />
                                <span>Google</span>
                            </button>
                            <button onClick={handleLinkedInLogin} className="flex items-center justify-center gap-3 px-4 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-xl transition-all">
                                <svg className="w-5 h-5 text-[#0077b5]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                                </svg>
                                <span>LinkedIn</span>
                            </button>
                        </div>

                        <div className="mt-8 text-center">
                            <p className="text-slate-500">New to ilearn? <button onClick={handleSignUp} className="text-emerald-600 font-semibold hover:underline ml-1">Create an account</button></p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LoginPage;