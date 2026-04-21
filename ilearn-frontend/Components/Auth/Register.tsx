"use client";
import React, { useState } from "react";
import axios from "axios";
import { User, Mail, Lock, ArrowRight, Zap, BookOpen } from "lucide-react";

const Register: React.FC = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"student" | "instructor">("student");
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

    const validateForm = () => {
        const newErrors: { name?: string; email?: string; password?: string } = {};
        if (!fullName.trim()) newErrors.name = "Full name is required";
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
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }

                .sg-root {
                    min-height: 100vh;
                    display: flex;
                    background: #f9fafb;
                    font-family: 'DM Sans', sans-serif;
                    color: #1a1a1a;
                }

                /* Left panel */
                .sg-panel {
                    display: none;
                    width: 380px;
                    flex-shrink: 0;
                    background: #1a1a1a;
                    flex-direction: column;
                    justify-content: space-between;
                    padding: 40px 36px;
                    position: relative;
                    overflow: hidden;
                }
                @media (min-width: 1024px) { .sg-panel { display: flex; } }

                .sg-panel-circles { position: absolute; inset: 0; pointer-events: none; }
                .sg-circle {
                    position: absolute;
                    border-radius: 50%;
                    border: 1px solid rgba(255,255,255,0.06);
                }
                .sg-circle-1 { width: 300px; height: 300px; top: -80px; left: -80px; }
                .sg-circle-2 { width: 220px; height: 220px; bottom: 60px; right: -60px; }
                .sg-circle-3 { width: 160px; height: 160px; bottom: 200px; left: 40px; }

                .sg-logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    position: relative;
                    z-index: 1;
                }
                .sg-logo-icon {
                    width: 32px; height: 32px;
                    background: #fff;
                    border-radius: 9px;
                    display: flex; align-items: center; justify-content: center;
                }
                .sg-logo-text {
                    font-size: 20px; font-weight: 700;
                    color: #fff; letter-spacing: -0.5px;
                }

                .sg-panel-body { position: relative; z-index: 1; }
                .sg-panel-heading {
                    font-size: 26px; font-weight: 700;
                    color: #fff; line-height: 1.25;
                    letter-spacing: -0.5px; margin-bottom: 12px;
                }
                .sg-panel-sub { font-size: 13px; color: #9ca3af; line-height: 1.6; }

                .sg-stats { display: flex; flex-direction: column; gap: 16px; position: relative; z-index: 1; }
                .sg-stat-item {
                    display: flex; align-items: center; gap: 14px;
                    padding: 14px 16px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 12px;
                }
                .sg-stat-icon {
                    width: 36px; height: 36px;
                    background: rgba(255,255,255,0.08);
                    border-radius: 9px;
                    display: flex; align-items: center; justify-content: center;
                    flex-shrink: 0;
                }
                .sg-stat-val { font-size: 16px; font-weight: 700; color: #fff; letter-spacing: -0.3px; }
                .sg-stat-label { font-size: 11px; color: #6b7280; margin-top: 1px; }

                /* Form area */
                .sg-form-area {
                    flex: 1;
                    display: flex; align-items: center; justify-content: center;
                    padding: 40px 24px;
                    overflow-y: auto;
                }
                .sg-card {
                    width: 100%; max-width: 420px;
                    background: #fff;
                    border: 1px solid #f0f0f0;
                    border-radius: 18px;
                    padding: 36px 32px;
                }

                /* Mobile logo */
                .sg-mobile-logo {
                    display: flex; align-items: center; gap: 8px;
                    margin-bottom: 28px;
                }
                @media (min-width: 1024px) { .sg-mobile-logo { display: none; } }
                .sg-mobile-logo-icon {
                    width: 28px; height: 28px;
                    background: #1a1a1a; border-radius: 8px;
                    display: flex; align-items: center; justify-content: center;
                }
                .sg-mobile-logo-text { font-size: 17px; font-weight: 700; color: #1a1a1a; letter-spacing: -0.4px; }

                .sg-heading { font-size: 20px; font-weight: 700; color: #1a1a1a; letter-spacing: -0.3px; margin-bottom: 4px; }
                .sg-subheading { font-size: 13px; color: #9ca3af; margin-bottom: 24px; }

                /* Fields */
                .sg-field { margin-bottom: 14px; }
                .sg-label { font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px; }
                .sg-input-wrap { position: relative; }
                .sg-input-icon {
                    position: absolute; left: 13px; top: 50%;
                    transform: translateY(-50%);
                    color: #9ca3af; pointer-events: none; display: flex;
                }
                .sg-input {
                    width: 100%;
                    padding: 10px 14px 10px 38px;
                    font-size: 13px; font-family: 'DM Sans', sans-serif;
                    color: #1a1a1a; background: #f9fafb;
                    border: 1.5px solid #e5e7eb;
                    border-radius: 10px; outline: none;
                    transition: border-color 0.15s, box-shadow 0.15s;
                }
                .sg-input::placeholder { color: #9ca3af; }
                .sg-input:focus {
                    border-color: #1a1a1a; background: #fff;
                    box-shadow: 0 0 0 3px rgba(26,26,26,0.06);
                }
                .sg-input-error {
                    border-color: #ef4444 !important;
                    box-shadow: 0 0 0 3px rgba(239,68,68,0.08) !important;
                }
                .sg-error-msg { font-size: 11px; color: #ef4444; margin-top: 5px; }

                /* Role toggle */
                .sg-role-label { font-size: 12px; font-weight: 600; color: #374151; margin-bottom: 8px; display: block; }
                .sg-role-group { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
                .sg-role-btn {
                    padding: 10px 14px;
                    font-size: 13px; font-weight: 500;
                    font-family: 'DM Sans', sans-serif;
                    border-radius: 10px;
                    border: 1.5px solid #e5e7eb;
                    background: #f9fafb;
                    color: #6b7280;
                    cursor: pointer;
                    transition: all 0.15s;
                }
                .sg-role-btn:hover { border-color: #1a1a1a; color: #1a1a1a; }
                .sg-role-btn-active {
                    border-color: #1a1a1a !important;
                    background: #1a1a1a !important;
                    color: #fff !important;
                }

                /* Submit */
                .sg-submit {
                    width: 100%;
                    background: #1a1a1a; color: #fff;
                    border: none; border-radius: 10px;
                    padding: 12px;
                    font-size: 13px; font-weight: 600;
                    font-family: 'DM Sans', sans-serif;
                    cursor: pointer;
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    margin-top: 6px;
                    transition: opacity 0.15s, transform 0.1s;
                }
                .sg-submit:hover { opacity: 0.88; }
                .sg-submit:active { transform: scale(0.99); }
                .sg-submit:disabled { opacity: 0.45; cursor: not-allowed; }

                /* Footer */
                .sg-footer { text-align: center; margin-top: 20px; font-size: 12px; color: #9ca3af; }
                .sg-footer-link {
                    color: #1a1a1a; font-weight: 600;
                    background: none; border: none; cursor: pointer;
                    font-family: 'DM Sans', sans-serif; font-size: 12px;
                    margin-left: 4px; padding: 0;
                }
                .sg-footer-link:hover { text-decoration: underline; }
            `}</style>

            <div className="sg-root">
                {/* Left Panel */}
                <aside className="sg-panel">
                    <div className="sg-panel-circles">
                        <div className="sg-circle sg-circle-1" />
                        <div className="sg-circle sg-circle-2" />
                        <div className="sg-circle sg-circle-3" />
                    </div>

                    <div className="sg-logo">
                        <div className="sg-logo-icon">
                            <Zap size={15} color="#1a1a1a" strokeWidth={2.5} />
                        </div>
                        <span className="sg-logo-text">ilearn</span>
                    </div>

                    <div className="sg-panel-body">
                        <div className="sg-panel-heading">
                            Join Our<br />Academic Community
                        </div>
                        <p className="sg-panel-sub">
                            Start your journey today and gain access to thousands of courses taught by world-class instructors.
                        </p>
                    </div>

                    <div className="sg-stats">
                        {[
                            { val: "50K+", label: "Active Learners" },
                            { val: "1,200+", label: "Courses Available" },
                            { val: "200+", label: "Partner Universities" },
                        ].map(({ val, label }) => (
                            <div className="sg-stat-item" key={label}>
                                <div className="sg-stat-icon">
                                    <BookOpen size={15} color="#9ca3af" />
                                </div>
                                <div>
                                    <div className="sg-stat-val">{val}</div>
                                    <div className="sg-stat-label">{label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Form Area */}
                <div className="sg-form-area">
                    <div className="sg-card">
                        {/* Mobile logo */}
                        <div className="sg-mobile-logo">
                            <div className="sg-mobile-logo-icon">
                                <Zap size={13} color="#fff" strokeWidth={2.5} />
                            </div>
                            <span className="sg-mobile-logo-text">ilearn</span>
                        </div>

                        <div className="sg-heading">Create Account</div>
                        <div className="sg-subheading">Join thousands of learners worldwide</div>

                        <form onSubmit={handleSubmit}>
                            {/* Full Name */}
                            <div className="sg-field">
                                <label className="sg-label">Full Name</label>
                                <div className="sg-input-wrap">
                                    <span className="sg-input-icon"><User size={15} /></span>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={fullName}
                                        onChange={(e) => { setFullName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: undefined })); }}
                                        className={`sg-input${errors.name ? " sg-input-error" : ""}`}
                                        required
                                    />
                                </div>
                                {errors.name && <p className="sg-error-msg">{errors.name}</p>}
                            </div>

                            {/* Email */}
                            <div className="sg-field">
                                <label className="sg-label">Email Address</label>
                                <div className="sg-input-wrap">
                                    <span className="sg-input-icon"><Mail size={15} /></span>
                                    <input
                                        type="email"
                                        placeholder="name@university.edu"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: undefined })); }}
                                        className={`sg-input${errors.email ? " sg-input-error" : ""}`}
                                        required
                                    />
                                </div>
                                {errors.email && <p className="sg-error-msg">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div className="sg-field">
                                <label className="sg-label">Password</label>
                                <div className="sg-input-wrap">
                                    <span className="sg-input-icon"><Lock size={15} /></span>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(prev => ({ ...prev, password: undefined })); }}
                                        className={`sg-input${errors.password ? " sg-input-error" : ""}`}
                                        required
                                    />
                                </div>
                                {errors.password && <p className="sg-error-msg">{errors.password}</p>}
                            </div>

                            {/* Role */}
                            <div>
                                <span className="sg-role-label">I am a</span>
                                <div className="sg-role-group">
                                    <button
                                        type="button"
                                        onClick={() => setRole("student")}
                                        className={`sg-role-btn${role === "student" ? " sg-role-btn-active" : ""}`}
                                    >
                                        Student
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole("instructor")}
                                        className={`sg-role-btn${role === "instructor" ? " sg-role-btn-active" : ""}`}
                                    >
                                        Instructor
                                    </button>
                                </div>
                            </div>

                            <button type="submit" disabled={isLoading} className="sg-submit">
                                {isLoading ? "Creating Account…" : "Create Account"}
                                {!isLoading && <ArrowRight size={15} />}
                            </button>
                        </form>

                        <div className="sg-footer">
                            Already have an account?
                            <button onClick={handleLogin} className="sg-footer-link">Sign in</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Register;