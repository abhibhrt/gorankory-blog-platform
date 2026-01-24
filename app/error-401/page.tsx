'use client'

import Link from "next/link";
// React Icons import
import { HiOutlineLockClosed } from "react-icons/hi2";
import { MdArrowBack } from "react-icons/md";

export default function UnauthorizedPage() {
    return (
        <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-[#050505] px-4">
            <div className="max-w-md w-full text-center space-y-8">

                {/* Icon & Visual */}
                <div className="relative flex justify-center">
                    {/* Background glow effect */}
                    <div className="absolute inset-0 bg-red-500/10 blur-3xl rounded-full" />
                    
                    <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] p-6 rounded-2xl shadow-2xl">
                        {/* React Icon: Lock */}
                        <HiOutlineLockClosed className="w-12 h-12 text-red-500" />
                    </div>
                </div>

                {/* Text Content */}
                <div className="space-y-3">
                    <h1 className="text-3xl font-bold tracking-tighter text-white uppercase">
                        Access Denied
                    </h1>
                    <p className="text-zinc-500 text-sm leading-relaxed max-w-[280px] mx-auto">
                        Bhai, aapke paas is page ko dekhne ki permission nahi hai. Please login karein ya home page par wapas jayein.
                    </p>
                </div>

                {/* Action Buttons */}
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
                        {/* React Icon: Arrow Back */}
                        <MdArrowBack className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>

                {/* Subtle Footer Note */}
                <div className="pt-8">
                    <p className="text-[10px] text-zinc-700 uppercase tracking-[0.2em]">
                        Error Code: 401 _ Unauthorized
                    </p>
                </div>
            </div>
        </div>
    );
}