"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUploadCloud, FiLock, FiImage, FiTrash2, FiLoader } from "react-icons/fi";
import BulkUpload from "@/components/BulkUpload";

export default function UploadPage() {
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // --- ADDED STATE FOR PERSISTENT IMAGE ---
    const [storedImage, setStoredImage] = useState<{ url: string, publicId: string } | null>(null);
    const [isUploadingImage, setIsUploadingImage] = useState(false);

    useEffect(() => {
        // 1. Auth Check
        fetch("/api/auth/me")
            .then((res) => res.json())
            .then((data) => {
                if (data.success) setUserId(data.userId);
            })
            .finally(() => setLoading(false));

        // 2. LOAD FROM LOCALSTORAGE ON MOUNT
        const saved = localStorage.getItem("gorankory_batch_image");
        if (saved) {
            try {
                setStoredImage(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse stored image");
            }
        }
    }, []);

    // --- ADDED IMAGE HANDLERS ---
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
            alert("Image upload failed");
        } finally {
            setIsUploadingImage(false);
        }
    };

    const handleImageDelete = async () => {
        if (!storedImage) return;
        if (!confirm("Delete image from Cloudinary and system?")) return;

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
            alert("Delete failed");
        }
    };

    if (loading) return <div className="text-white p-10">Authenticating...</div>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            {/* Header omitted for brevity... */}

            {/* --- UPDATED IMAGE SECTION --- */}
            <motion.div className="mb-8 p-5 bg-[#080808] border border-zinc-800 rounded-[2px]">
                <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <FiImage className="text-xs" />
                    Persistent Batch Cover
                </h3>

                <div className="flex items-center gap-4">
                    {!storedImage ? (
                        <label className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-zinc-700 bg-[#050505] text-[10px] uppercase font-bold tracking-widest rounded-[2px] hover:bg-[#111] transition">
                            {isUploadingImage ? <FiLoader className="animate-spin" /> : <FiUploadCloud />}
                            {isUploadingImage ? "Uploading..." : "Select Master Image"}
                            <input type="file" accept="image/*" hidden onChange={handleImageUpload} disabled={isUploadingImage} />
                        </label>
                    ) : (
                        <div className="flex items-center gap-4 bg-[#050505] p-2 border border-zinc-800 rounded-[2px]">
                            <img src={storedImage.url} alt="Preview" className="w-16 h-16 object-cover border border-zinc-700" />
                            <div className="flex flex-col gap-1">
                                <span className="text-[9px] text-emerald-500 font-mono uppercase">Ready for Deployment</span>
                                <button
                                    onClick={handleImageDelete}
                                    className="flex items-center gap-1 text-[9px] text-red-500 uppercase font-bold hover:text-red-400"
                                >
                                    <FiTrash2 /> Remove Asset
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <BulkUpload userId={userId || ""} storedImage={storedImage} />
            </motion.div>
        </div>
    );
}