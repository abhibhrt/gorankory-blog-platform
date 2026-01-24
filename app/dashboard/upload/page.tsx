"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiUploadCloud,
    FiImage,
    FiTrash2,
    FiLoader,
    FiCheckCircle,
    FiAlertTriangle
} from "react-icons/fi";
import BulkUpload from "@/components/BulkUpload";

export default function UploadPage({ user }: { user: { name: string, email: string } | null }) {
    const [storedImage, setStoredImage] = useState<{ url: string, publicId: string } | null>(null);
    const [isUploadingImage, setIsUploadingImage] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("gorankory_batch_image");
        if (saved) {
            try {
                setStoredImage(JSON.parse(saved));
            } catch {
                console.error("Transmission Error: Failed to parse stored asset");
            }
        }
    }, []);


    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploadingImage(true);
        const formData = new FormData();
        formData.append("image", file);

        try {
            const res = await fetch("/api/articles/image", { method: "POST", body: formData });
            const data = await res.json();
            if (data.success) {
                const imageData = { url: data.url, publicId: data.publicId };
                setStoredImage(imageData);
                localStorage.setItem("gorankory_batch_image", JSON.stringify(imageData));
            }
        } catch (err) {
            console.error("Ingestion Error:", err);
        } finally {
            setIsUploadingImage(false);
        }
    };

    const handleImageDelete = async () => {
        if (!storedImage) return;
        if (!confirm("Confirm asset termination? This will remove the image from the cloud.")) return;

        try {
            const res = await fetch("/api/articles/image", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ publicId: storedImage.publicId })
            });
            const data = await res.json();
            if (data.success) {
                setStoredImage(null);
                localStorage.removeItem("gorankory_batch_image");
            }
        } catch (err) {
            console.error("Termination Error:", err);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="mb-12 border-l-2 border-indigo-500 pl-6">
                <h1 className="text-3xl font-bold tracking-tighter text-white uppercase">Batch Ingestion</h1>
                <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-[0.2em] font-medium">
                    Sector: {user?.name?.slice(-12).toUpperCase() || "UNAUTHORIZED"}
                </p>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 p-6 bg-[#080808] border border-zinc-900 rounded-[2px] relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <FiImage size={40} />
                </div>

                <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                    <span className="w-1 h-1 bg-indigo-500 rounded-full" />
                    Master Cover Protocol
                </h3>

                <div className="relative">
                    <AnimatePresence mode="wait">
                        {!storedImage ? (
                            <motion.label
                                key="upload-prompt"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="group cursor-pointer flex flex-col items-center justify-center gap-4 py-12 border border-dashed border-zinc-800 bg-[#050505] hover:border-indigo-500/50 transition-all rounded-[2px]"
                            >
                                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:text-indigo-400 transition-colors">
                                    {isUploadingImage ? <FiLoader className="animate-spin" /> : <FiUploadCloud />}
                                </div>
                                <div className="text-center">
                                    <span className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-400">
                                        {isUploadingImage ? "Syncing with Cloudinary..." : "Select Master Asset"}
                                    </span>
                                    <p className="text-[9px] text-zinc-600 mt-1 uppercase tracking-tighter">JPG, PNG, WEBP (Max 5MB)</p>
                                </div>
                                <input type="file" accept="image/*" hidden onChange={handleImageUpload} disabled={isUploadingImage} />
                            </motion.label>
                        ) : (
                            <motion.div
                                key="asset-preview"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col md:flex-row items-center gap-6 bg-[#050505] p-4 border border-zinc-800 rounded-[2px]"
                            >
                                <img
                                    src={storedImage.url}
                                    alt="Asset Preview"
                                    className="w-full md:w-32 h-32 object-cover border border-zinc-800 rounded-[1px] grayscale hover:grayscale-0 transition-all duration-500"
                                />
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-2">
                                        <FiCheckCircle className="text-emerald-500 text-xs" />
                                        <span className="text-[10px] text-emerald-500 font-mono font-bold uppercase tracking-widest">
                                            Asset Primed For Deployment
                                        </span>
                                    </div>
                                    <p className="text-[9px] text-zinc-500 uppercase leading-relaxed max-w-md">
                                        This image will be automatically attached to all articles in the next Excel upload.
                                        Removing this asset will reset batch connectivity.
                                    </p>
                                    <button
                                        onClick={handleImageDelete}
                                        className="cursor-pointer flex items-center gap-2 px-3 py-1.5 bg-rose-500/5 border border-rose-500/20 text-[9px] text-rose-500 uppercase font-black hover:bg-rose-500 hover:text-white transition-all rounded-[1px]"
                                    >
                                        <FiTrash2 /> Delete Image
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                {!storedImage && (
                    <div className="mb-4 flex items-center gap-2 p-3 bg-amber-500/5 border border-amber-500/10 rounded-[1px]">
                        <FiAlertTriangle className="text-amber-500 text-xs" />
                        <span className="text-[9px] text-amber-500 uppercase font-bold tracking-tighter">
                            Warning: No master image detected. Articles will deploy without visual assets.
                        </span>
                    </div>
                )}
                <BulkUpload storedImage={storedImage} />
            </motion.div>
        </div>
    );
}