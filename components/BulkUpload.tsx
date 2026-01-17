"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { motion, AnimatePresence } from "framer-motion";
import { FiAlertCircle, FiCheckCircle, FiDownload } from "react-icons/fi";

type BulkUploadProps = {
    userId: string;
    imageFile: File | null;
};

export default function BulkUpload({ userId, imageFile }: BulkUploadProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [progress, setProgress] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [downloadData, setDownloadData] = useState<any[] | null>(null);

    const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Reset states
        setStatus("loading");
        setErrorMessage("");
        setDownloadData(null);

        // 1. Vercel Payload Limit Check (4.5MB total)
        const imageSize = imageFile?.size || 0;
        const excelSize = file.size;
        const totalSizeMB = (imageSize + excelSize) / (1024 * 1024);

        if (totalSizeMB > 4.5) {
            setStatus("error");
            setErrorMessage(`Payload too large (${totalSizeMB.toFixed(2)}MB). Please keep image + excel under 4.5MB for production.`);
            return;
        }

        setProgress("Reading terminal data...");

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                const bstr = evt.target?.result;
                const wb = XLSX.read(bstr, { type: "binary" });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const data = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];

                const articles = data.slice(1)
                    .filter((row) => row[0])
                    .map((row) => ({
                        title: String(row[0] || "").trim(),
                        articleHtml: String(row[1] || "").trim(),
                        metaHtml: String(row[2] || "").trim(),
                    }));

                if (articles.length === 0) throw new Error("Excel sheet is empty.");

                setProgress(`Injecting ${articles.length} assets...`);

                const formData = new FormData();
                formData.append("userId", userId);
                formData.append("articles", JSON.stringify(articles));
                if (imageFile) formData.append("image", imageFile);

                const res = await fetch("/api/articles/upload", {
                    method: "POST",
                    body: formData,
                });

                // 2. SAFE JSON PARSING
                const contentType = res.headers.get("content-type");
                if (!contentType || !contentType.includes("application/json")) {
                    if (res.status === 413) throw new Error("Server rejected upload: File size exceeds 4.5MB limit.");
                    throw new Error(`Server returned non-JSON response (Status: ${res.status})`);
                }

                const result = await res.json();

                if (!res.ok || !result.success) {
                    throw new Error(result.error || "Upload protocol failed.");
                }

                setDownloadData(result.urls);
                setStatus("success");
                setProgress("Ingestion Complete");

            } catch (err: any) {
                console.error("Upload Error:", err);
                setErrorMessage(err.message || "Unknown error occurred during ingestion.");
                setStatus("error");
            }
        };

        reader.onerror = () => {
            setErrorMessage("Failed to read the Excel file.");
            setStatus("error");
        };

        reader.readAsBinaryString(file);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0a0a0a] border border-zinc-900 p-6 rounded-[2px] max-w-2xl mx-auto shadow-2xl"
        >
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-lg font-bold text-white uppercase tracking-tighter italic">Bulk Ingestion</h2>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Status: {status}</p>
                </div>
                {status === "success" && <FiCheckCircle className="text-emerald-500 text-xl" />}
                {status === "error" && <FiAlertCircle className="text-red-500 text-xl" />}
            </div>

            {/* Error Message Display */}
            <AnimatePresence>
                {status === "error" && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: "auto", opacity: 1 }}
                        className="mb-4 p-3 bg-red-950/30 border border-red-900/50 rounded-[2px]"
                    >
                        <p className="text-[10px] text-red-400 font-mono leading-relaxed">
                            [ERROR_LOG]: {errorMessage}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Dropzone Area */}
            <label className={`
                relative border-2 border-dashed p-12 text-center cursor-pointer transition-all duration-300 block
                ${status === "loading" ? "border-indigo-500 bg-indigo-500/5" : "border-zinc-800 hover:border-zinc-600 bg-[#050505]"}
                ${status === "error" ? "border-red-900 bg-red-950/5" : ""}
            `}>
                <input 
                    type="file" 
                    accept=".xlsx" 
                    className="hidden" 
                    onChange={handleExcelUpload} 
                    disabled={status === "loading"} 
                />

                {status === "loading" ? (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em]">{progress}</span>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <span className="text-zinc-400 text-xs font-bold uppercase tracking-widest block">Execute XLSX Ingestion</span>
                        <span className="text-zinc-600 text-[9px] uppercase tracking-wider block">Max Payload: 4.5MB (Images + Data)</span>
                    </div>
                )}
            </label>

            {/* Success Actions */}
            {downloadData && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
                    <button
                        onClick={() => {
                            const ws = XLSX.utils.json_to_sheet(downloadData);
                            const wb = XLSX.utils.book_new();
                            XLSX.utils.book_append_sheet(wb, ws, "URLs");
                            XLSX.writeFile(wb, "GoRankory_Batch_Report.xlsx");
                        }}
                        className="w-full flex items-center justify-center gap-2 bg-white text-black py-3 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-200 transition"
                    >
                        <FiDownload /> Download URL Index Report
                    </button>
                    <p className="text-center text-[9px] text-zinc-500 mt-3 uppercase tracking-widest font-medium">
                        Deployment Successful: Asset index mapped to report
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
}