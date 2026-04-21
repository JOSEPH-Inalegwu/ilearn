"use client";
import React, { useState } from "react";
import axios from "axios";
import { BookOpen, Mail, Lock, ArrowRight, Zap } from "lucide-react";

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
            const response = await axios.post("http://127.0.0.1:8000/api/login", { email, password });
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
    const handleSignUp = () => window.location.href = "/register";

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { font-family: 'DM Sans', sans-serif; }

                .il-root {
                    min-height: 100vh;
                    display: flex;
                    background: #f9fafb;
                    font-family: 'DM Sans', sans-serif;
                    color: #1a1a1a;
                }

                /* Left panel */
                .il-panel {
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
                @media (min-width: 1024px) { .il-panel { display: flex; } }

                .il-panel-circles {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                }
                .il-circle {
                    position: absolute;
                    border-radius: 50%;
                    border: 1px solid rgba(255,255,255,0.06);
                }
                .il-circle-1 { width: 300px; height: 300px; top: -80px; left: -80px; }
                .il-circle-2 { width: 220px; height: 220px; bottom: 60px; right: -60px; }
                .il-circle-3 { width: 160px; height: 160px; bottom: 200px; left: 40px; }

                .il-logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    position: relative;
                    z-index: 1;
                }
                .il-logo-icon {
                    width: 32px;
                    height: 32px;
                    background: #fff;
                    border-radius: 9px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .il-logo-text {
                    font-size: 20px;
                    font-weight: 700;
                    color: #fff;
                    letter-spacing: -0.5px;
                }

                .il-panel-body {
                    position: relative;
                    z-index: 1;
                }
                .il-panel-heading {
                    font-size: 26px;
                    font-weight: 700;
                    color: #fff;
                    line-height: 1.25;
                    letter-spacing: -0.5px;
                    margin-bottom: 12px;
                }
                .il-panel-sub {
                    font-size: 13px;
                    color: #9ca3af;
                    line-height: 1.6;
                }

                .il-stats {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    position: relative;
                    z-index: 1;
                }
                .il-stat-item {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 14px 16px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 12px;
                }
                .il-stat-icon {
                    width: 36px;
                    height: 36px;
                    background: rgba(255,255,255,0.08);
                    border-radius: 9px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .il-stat-val {
                    font-size: 16px;
                    font-weight: 700;
                    color: #fff;
                    letter-spacing: -0.3px;
                }
                .il-stat-label {
                    font-size: 11px;
                    color: #6b7280;
                    margin-top: 1px;
                }

                /* Right — form area */
                .il-form-area {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 24px;
                }
                .il-card {
                    width: 100%;
                    max-width: 420px;
                    background: #fff;
                    border: 1px solid #f0f0f0;
                    border-radius: 18px;
                    padding: 36px 32px;
                }

                /* Mobile logo */
                .il-mobile-logo {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 28px;
                }
                @media (min-width: 1024px) { .il-mobile-logo { display: none; } }
                .il-mobile-logo-icon {
                    width: 28px;
                    height: 28px;
                    background: #1a1a1a;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .il-mobile-logo-text {
                    font-size: 17px;
                    font-weight: 700;
                    color: #1a1a1a;
                    letter-spacing: -0.4px;
                }

                .il-heading {
                    font-size: 20px;
                    font-weight: 700;
                    color: #1a1a1a;
                    letter-spacing: -0.3px;
                    margin-bottom: 4px;
                }
                .il-subheading {
                    font-size: 13px;
                    color: #9ca3af;
                    margin-bottom: 28px;
                }

                /* Fields */
                .il-field { margin-bottom: 16px; }
                .il-field-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 6px;
                }
                .il-label {
                    font-size: 12px;
                    font-weight: 600;
                    color: #374151;
                }
                .il-forgot {
                    font-size: 12px;
                    font-weight: 500;
                    color: #6b7280;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0;
                    font-family: 'DM Sans', sans-serif;
                }
                .il-forgot:hover { color: #1a1a1a; }

                .il-input-wrap { position: relative; }
                .il-input-icon {
                    position: absolute;
                    left: 13px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #9ca3af;
                    pointer-events: none;
                    display: flex;
                }
                .il-input {
                    width: 100%;
                    padding: 10px 14px 10px 38px;
                    font-size: 13px;
                    font-family: 'DM Sans', sans-serif;
                    color: #1a1a1a;
                    background: #f9fafb;
                    border: 1.5px solid #e5e7eb;
                    border-radius: 10px;
                    outline: none;
                    transition: border-color 0.15s, box-shadow 0.15s;
                }
                .il-input::placeholder { color: #9ca3af; }
                .il-input:focus {
                    border-color: #1a1a1a;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(26,26,26,0.06);
                }
                .il-input-error {
                    border-color: #ef4444 !important;
                    box-shadow: 0 0 0 3px rgba(239,68,68,0.08) !important;
                }
                .il-error-msg {
                    font-size: 11px;
                    color: #ef4444;
                    margin-top: 5px;
                }

                /* Submit */
                .il-submit {
                    width: 100%;
                    background: #1a1a1a;
                    color: #fff;
                    border: none;
                    border-radius: 10px;
                    padding: 12px;
                    font-size: 13px;
                    font-weight: 600;
                    font-family: 'DM Sans', sans-serif;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    margin-top: 20px;
                    transition: opacity 0.15s, transform 0.1s;
                }
                .il-submit:hover { opacity: 0.88; }
                .il-submit:active { transform: scale(0.99); }
                .il-submit:disabled { opacity: 0.45; cursor: not-allowed; }

                /* Divider */
                .il-divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 20px 0;
                }
                .il-divider-line { flex: 1; height: 1px; background: #f0f0f0; }
                .il-divider-text { font-size: 11px; color: #9ca3af; white-space: nowrap; }

                /* Social */
                .il-socials { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                .il-social-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 10px 14px;
                    background: #f9fafb;
                    border: 1.5px solid #e5e7eb;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 500;
                    font-family: 'DM Sans', sans-serif;
                    color: #374151;
                    cursor: pointer;
                    transition: border-color 0.15s, background 0.15s;
                }
                .il-social-btn:hover { border-color: #1a1a1a; background: #fff; }
                .il-social-img { width: 16px; height: 16px; object-fit: contain; }

                /* Footer */
                .il-footer {
                    text-align: center;
                    margin-top: 20px;
                    font-size: 12px;
                    color: #9ca3af;
                }
                .il-footer-link {
                    color: #1a1a1a;
                    font-weight: 600;
                    background: none;
                    border: none;
                    cursor: pointer;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    margin-left: 4px;
                    padding: 0;
                }
                .il-footer-link:hover { text-decoration: underline; }
            `}</style>

            <div className="il-root">
                {/* Left Panel */}
                <aside className="il-panel">
                    <div className="il-panel-circles">
                        <div className="il-circle il-circle-1" />
                        <div className="il-circle il-circle-2" />
                        <div className="il-circle il-circle-3" />
                    </div>

                    <div className="il-logo">
                        <div className="il-logo-icon">
                            <Zap size={15} color="#1a1a1a" strokeWidth={2.5} />
                        </div>
                        <span className="il-logo-text">ilearn</span>
                    </div>

                    <div className="il-panel-body">
                        <div className="il-panel-heading">
                            Embark on Your<br />Academic Journey
                        </div>
                        <p className="il-panel-sub">
                            Access world-class educational resources, connect with leading academics, and unlock your full potential.
                        </p>
                    </div>

                    <div className="il-stats">
                        {[
                            { val: "50K+", label: "Active Learners" },
                            { val: "1,200+", label: "Courses Available" },
                            { val: "200+", label: "Partner Universities" },
                        ].map(({ val, label }) => (
                            <div className="il-stat-item" key={label}>
                                <div className="il-stat-icon">
                                    <BookOpen size={15} color="#9ca3af" />
                                </div>
                                <div>
                                    <div className="il-stat-val">{val}</div>
                                    <div className="il-stat-label">{label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Form Area */}
                <div className="il-form-area">
                    <div className="il-card">
                        {/* Mobile logo */}
                        <div className="il-mobile-logo">
                            <div className="il-mobile-logo-icon">
                                <Zap size={13} color="#fff" strokeWidth={2.5} />
                            </div>
                            <span className="il-mobile-logo-text">ilearn</span>
                        </div>

                        <div className="il-heading">Welcome back</div>
                        <div className="il-subheading">Enter your credentials to access your account</div>

                        <form onSubmit={handleSubmit}>
                            {/* Email */}
                            <div className="il-field">
                                <label htmlFor="email" className="il-label">Email Address</label>
                                <div className="il-input-wrap">
                                    <span className="il-input-icon"><Mail size={15} /></span>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="name@university.edu"
                                        required
                                        value={email}
                                        onChange={handleEmailChange}
                                        className={`il-input${errors.email ? " il-input-error" : ""}`}
                                    />
                                </div>
                                {errors.email && <p className="il-error-msg">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div className="il-field">
                                <div className="il-field-top">
                                    <label htmlFor="password" className="il-label">Password</label>
                                    <button type="button" onClick={handleForgotPassword} className="il-forgot">Forgot password?</button>
                                </div>
                                <div className="il-input-wrap">
                                    <span className="il-input-icon"><Lock size={15} /></span>
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        required
                                        value={password}
                                        onChange={handlePasswordChange}
                                        className={`il-input${errors.password ? " il-input-error" : ""}`}
                                    />
                                </div>
                                {errors.password && <p className="il-error-msg">{errors.password}</p>}
                            </div>

                            <button type="submit" disabled={isLoading} className="il-submit">
                                {isLoading ? "Signing in…" : "Sign In"}
                                {!isLoading && <ArrowRight size={15} />}
                            </button>
                        </form>

                        <div className="il-divider">
                            <div className="il-divider-line" />
                            <span className="il-divider-text">Or continue with</span>
                            <div className="il-divider-line" />
                        </div>

                        <div className="il-socials">
                            <button onClick={handleGoogleLogin} className="il-social-btn">
                                <img alt="Google" className="il-social-img" src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" />
                                Google
                            </button>
                            <button onClick={handleLinkedInLogin} className="il-social-btn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#0077b5">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                                LinkedIn
                            </button>
                        </div>

                        <div className="il-footer">
                            New to ilearn?
                            <button onClick={handleSignUp} className="il-footer-link">Create an account</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LoginPage;