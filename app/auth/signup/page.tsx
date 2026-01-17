"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiUser, FiMail, FiLock, FiChevronRight, FiShield } from 'react-icons/fi';

export default function SignUp() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                window.location.href = '/auth/signin';
            } else {
                const data = await res.json();
                console.error(data.error || "Registration failed");
            }
        } catch (err) {
            console.error("Signup error", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050505] px-4 selection:bg-indigo-500/30">
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[420px]"
            >
                {/* Brand Header */}
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
                        <div className="relative w-6 h-6 border-2 border-white group-hover:border-indigo-500 transition-colors rotate-45 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white group-hover:bg-indigo-500 transition-colors" />
                        </div>
                        <span className="text-xl font-bold tracking-tighter text-white uppercase italic">GoRankory</span>
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tighter text-white uppercase">Initialize Account</h1>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] mt-2 font-medium">
                        Requesting Network Credentials
                    </p>
                </div>

                <div className="bg-[#0a0a0a] border border-zinc-900 p-8 rounded-[2px] shadow-2xl relative overflow-hidden">
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold mb-2 ml-1 tracking-widest">
                                <FiUser className="text-indigo-500" /> Full Name
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="Operator Name"
                                className="w-full bg-[#050505] border border-zinc-800 p-3 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-zinc-800 rounded-[1px]"
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold mb-2 ml-1 tracking-widest">
                                <FiMail className="text-indigo-500" /> Professional Email
                            </label>
                            <input
                                type="email"
                                required
                                placeholder="name@company.com"
                                className="w-full bg-[#050505] border border-zinc-800 p-3 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-zinc-800 rounded-[1px]"
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold mb-2 ml-1 tracking-widest">
                                <FiLock className="text-indigo-500" /> Create Access Key
                            </label>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-[#050505] border border-zinc-800 p-3 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-zinc-800 rounded-[1px]"
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                            />
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-[1px] mb-2">
                            <FiShield className="text-indigo-500 mt-0.5 shrink-0" size={14} />
                            <p className="text-[9px] text-zinc-500 leading-relaxed uppercase tracking-tighter">
                                By registering, you agree to the 90-day data purge protocol and network security standards.
                            </p>
                        </div>

                        <button
                            disabled={loading}
                            className="group w-full bg-white text-black py-3 text-[11px] font-black uppercase tracking-[0.2em] mt-2 hover:bg-indigo-500 hover:text-white active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-[1px] flex items-center justify-center gap-2"
                        >
                            {loading ? "Allocating Resources..." : (
                                <>
                                    Establish Identity
                                    <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Footer link */}
                <div className="mt-8 text-center">
                    <p className="text-[11px] text-zinc-500 uppercase tracking-tight">
                        Identity already exists?{" "}
                        <Link href="/auth/signin" className="text-indigo-500 hover:text-white font-bold transition-colors underline underline-offset-4 decoration-indigo-500/30">
                            Sign In to Console
                        </Link>
                    </p>
                </div>
            </motion.div>

            {/* Background Decorative Element */}
            <div className="fixed bottom-8 right-8 hidden md:block">
                <span className="text-[9px] font-mono text-zinc-800 select-none uppercase tracking-[0.6em]">
                    GoRankory // Deployment Alpha
                </span>
            </div>
        </div>
    );
}