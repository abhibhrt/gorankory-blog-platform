"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    FiMail,
    FiLock,
    FiChevronRight,
    FiShield,
    FiActivity,
} from "react-icons/fi";

export default function SignIn() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const searchParams = useSearchParams();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/auth/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
                credentials: "include",
            });

            const data = await res.json();

            if (!res.ok) {
                console.error(data.error || "Authentication failed");
                return;
            }
            const redirectTo = searchParams.get("redirect") || "/dashboard";
            window.location.replace(redirectTo);
        } catch (err) {
            console.error("Login error", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050505] px-4 selection:bg-indigo-500/30 font-sans">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[400px]"
            >
                {/* Brand Header */}
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
                        <div className="relative w-6 h-6 border-2 border-white group-hover:border-indigo-500 transition-colors rotate-45 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white group-hover:bg-indigo-500 transition-colors" />
                        </div>
                        <span className="text-xl font-bold tracking-tighter text-white uppercase italic">GoRankory</span>
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tighter text-white uppercase">System Access</h1>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] mt-2 font-medium">
                        Secure Environment
                    </p>
                </div>

                <div className="bg-[#0a0a0a] border border-zinc-900 p-8 rounded-[2px] shadow-2xl relative overflow-hidden">
                    {/* Decorative accent */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold mb-2 ml-1 tracking-widest">
                                <FiMail className="text-indigo-500" /> Identity / Email
                            </label>
                            <input
                                type="email"
                                required
                                placeholder="operator@gorankory.com"
                                className="w-full bg-[#050505] border border-zinc-800 p-3 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-zinc-800 rounded-[1px]"
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2 ml-1">
                                <label className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                                    <FiLock className="text-indigo-500" /> Access Key
                                </label>
                                <Link href="#" className="text-[9px] text-zinc-600 hover:text-white transition-colors uppercase font-bold tracking-tighter">
                                    Forgot Key?
                                </Link>
                            </div>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-[#050505] border border-zinc-800 p-3 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-zinc-800 rounded-[1px]"
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                            />
                        </div>

                        <button
                            disabled={loading}
                            className="group w-full bg-white text-black py-3 text-[11px] font-black uppercase tracking-[0.2em] mt-4 hover:bg-indigo-500 hover:text-white active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-[1px] flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <FiActivity className="animate-spin" />
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    Initialize Session
                                    <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-zinc-900/50 text-center">
                        <p className="text-[10px] text-zinc-600 uppercase tracking-widest">
                            Unauthorized access is logged.
                        </p>
                    </div>
                </div>

                {/* Footer link */}
                <div className="mt-8 text-center">
                    <p className="text-[11px] text-zinc-500 uppercase tracking-tight">
                        New Operator?{" "}
                        <Link href="/auth/signup" className="text-indigo-500 hover:text-white font-bold transition-colors underline underline-offset-4 decoration-indigo-500/30">
                            Apply for credentials
                        </Link>
                    </p>
                </div>
            </motion.div>

            {/* Background Decorative Element */}
            <div className="fixed bottom-8 left-8 hidden md:block">
                <div className="flex items-center gap-3 opacity-20">
                    <FiShield className="text-zinc-500" />
                    <span className="text-[9px] font-mono text-zinc-500 select-none uppercase tracking-[0.4em]">
                        Encryption: AES-256-GCM
                    </span>
                </div>
            </div>
        </div>
    );
}