'use client'

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/app/store/useAuthStore";

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const isAuthenticated = !!user;

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/signout", { method: "POST" });
      logout();
      setIsOpen(false);
      window.location.href = "/";
    }
    catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <nav className="border-b border-[#1a1a1a] bg-[#050505]/90 backdrop-blur-xl sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <img src="/icon.png" alt="GoRankory Logo" className="w-10 h-10 object-contain" />
          <span className="text-lg font-bold tracking-tighter text-white uppercase ml-2">
            GoRankory
          </span>
        </Link>

        {/* Action Section */}
        <div className="flex items-center gap-5">
          {!isAuthenticated ? (
            <>
              <Link href="/auth/signin" className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link href="/auth/signup" className="bg-white text-black px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-[2px] hover:bg-zinc-200 transition-all active:scale-95">
                Get Started
              </Link>
            </>
          ) : (
            <div className="relative" ref={dropdownRef}>
              {/* Profile Toggle Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer flex items-center gap-3 pl-4 border-l border-[#1a1a1a] hover:opacity-80 transition-opacity"
              >
                <div className="flex flex-col items-end leading-none">
                  <span className="text-[11px] font-bold text-white tracking-tight">{user?.name}</span>
                  <span className="text-[9px] text-zinc-500 font-medium mt-1">{user?.email}</span>
                </div>
                <div className="w-8 h-8 bg-zinc-800 border border-[#222] rounded-full overflow-hidden flex items-center justify-center">
                  {user?.image ? (
                    <img src={user?.image} alt={user?.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[10px] font-bold text-zinc-400">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              </button>

              {/* Dropdown Popup */}
              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#0a0a0a] border border-[#1a1a1a] rounded-sm shadow-2xl py-1 z-50 animate-in fade-in zoom-in duration-150">
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 text-[11px] font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <hr className="border-[#1a1a1a] my-1" />
                  <button
                    onClick={handleLogout}
                    className="cursor-pointer w-full text-left px-4 py-2 text-[11px] font-medium text-red-500 hover:bg-zinc-900 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}