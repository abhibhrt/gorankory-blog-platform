"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiHome } from 'react-icons/fi';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 selection:bg-indigo-500/30 overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="relative z-10 max-w-xl w-full text-center">
                <div className="relative flex justify-center">
                    <div className="absolute inset-0 bg-red-500/10 blur-3xl rounded-full" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative inline-block mb-8"
                    >
                        <span className="text-[120px] md:text-[180px] font-black text-white leading-none tracking-tighter opacity-5 select-none">
                            401
                        </span>
                    </motion.div>
                </div>

                <header className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-[ -0.04em] mb-4">
                        Access <span className="text-zinc-700">Denied</span>
                    </h1>
                    <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-md mx-auto font-medium">
                        You do not have permission to access this resource, Signin to Gorankory and get access.
                    </p>
                </header>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                    <Link
                        href="/auth/signin"
                        className="bg-white text-black px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider rounded-[2px] hover:bg-zinc-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        Sign In Now
                    </Link>

                    <Link
                        href="/"
                        className="border border-[#1a1a1a] text-zinc-400 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider rounded-[2px] hover:bg-zinc-900 hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                        <FiHome className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}