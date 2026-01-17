"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUploadCloud, FiLock, FiImage } from "react-icons/fi";
import BulkUpload from "@/components/BulkUpload";

// We use "export default" to satisfy the Next.js AppPageConfig requirement
export default function UploadPage() {
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [imageFile, setImageFile] = useState<File | null>(null);

    useEffect(() => {
        // Use a standard fetch with error handling
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/auth/me");
                const data = await res.json();
                if (data.success) {
                    setUserId(data.userId);
                }
            } catch (err) {
                console.error("Auth check failed:", err);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
                <div className="w-4 h-4 border-2 border-zinc-800 border-t-white animate-spin rounded-full" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
                    Authenticating Terminal...
                </span>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-zinc-900 pb-8">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="flex items-center gap-2 mb-2">
                        <FiUploadCloud className="text-indigo-500 text-lg" />
                        <h1 className="text-2xl font-bold tracking-tighter text-white uppercase">
                            Data Ingestion
                        </h1>
                    </div>
                    <p className="text-zinc-500 text-[11px] uppercase tracking-[0.1em] font-medium">
                        Deploy bulk assets to the GoRankory Edge Network
                    </p>
                </motion.div>

                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0a] border border-zinc-800 rounded-[2px]">
                    <FiLock className="text-[10px] text-emerald-500" />
                    <span className="text-[9px] font-mono text-zinc-400 uppercase">
                        Securely Authenticated
                    </span>
                </div>
            </div>

            {/* Image Upload Area */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-5 bg-[#080808] border border-zinc-800 rounded-[2px]"
            >
                <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <FiImage className="text-xs" />
                    Batch Cover Image (Optional)
                </h3>

                <div className="flex items-center gap-4">
                    <label className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-zinc-700 bg-[#050505] text-[10px] uppercase font-bold tracking-widest rounded-[2px] hover:bg-[#111] transition">
                        <FiUploadCloud />
                        Select Image
                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) setImageFile(file);
                            }}
                        />
                    </label>

                    {imageFile && (
                        <div className="relative">
                            <img
                                src={URL.createObjectURL(imageFile)}
                                alt="Preview"
                                className="w-16 h-16 object-cover rounded-[2px] border border-zinc-700"
                            />
                            <button 
                                onClick={() => setImageFile(null)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 text-[8px] flex items-center justify-center"
                            >
                                ✕
                            </button>
                        </div>
                    )}
                </div>

                <p className="mt-3 text-[10px] text-zinc-500 uppercase tracking-wide">
                    This image will be applied to all uploaded articles
                </p>
            </motion.div>

            {/* Bulk Upload Logic */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <BulkUpload userId={userId || ""} imageFile={imageFile} />
            </motion.div>

            <div className="mt-12 pt-6 border-t border-zinc-900">
                <p className="text-[9px] text-zinc-600 text-center uppercase tracking-[0.3em] font-medium">
                    Purge Protocol Active: Data remains live for 90 days post-ingestion
                </p>
            </div>
        </div>
    );
}