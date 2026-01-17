"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

type BulkUploadProps = {
    userId: string;
    imageFile: File | null;
};

export default function BulkUpload({ userId }: BulkUploadProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [progress, setProgress] = useState("");
    const [downloadData, setDownloadData] = useState<any[] | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);

    const handleExcelUpload = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setStatus("loading");
        setProgress("Reading Excel file...");

        const reader = new FileReader();

        reader.onload = async (evt) => {
            try {
                const bstr = evt.target?.result;
                const wb = XLSX.read(bstr, { type: "binary" });
                const ws = wb.Sheets[wb.SheetNames[0]];

                const data = XLSX.utils.sheet_to_json(ws, {
                    header: 1,
                }) as any[][];

                const articles = data
                    .slice(1)
                    .filter((row) => row[0])
                    .map((row) => ({
                        title: String(row[0] || "").trim(),
                        articleHtml: String(row[1] || "").trim(),
                        metaHtml: String(row[2] || "").trim(),
                    }));

                if (articles.length === 0) {
                    alert("No valid rows found.");
                    setStatus("idle");
                    return;
                }

                setProgress("Uploading to server...");

                // ✅ FORM DATA
                const formData = new FormData();
                formData.append("userId", userId);
                formData.append("articles", JSON.stringify(articles));

                if (imageFile) {
                    formData.append("image", imageFile);
                }

                const res = await fetch("/api/articles/batch", {
                    method: "POST",
                    body: formData,
                });

                const result = await res.json();

                if (!res.ok || !result.success) {
                    throw new Error(result.error || "Upload failed");
                }

                setDownloadData(result.urls);
                setStatus("success");
                setProgress("Upload complete");
            } catch (err: any) {
                console.error("Upload error", err);
                alert(err.message);
                setStatus("idle");
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 rounded max-w-2xl mx-auto"
        >
            <h2 className="text-xl font-bold text-white mb-1">
                Bulk Ingestion
            </h2>

            <p className="text-gray-500 text-xs mb-6">
                Status: {status.toUpperCase()}
            </p>

            {/* IMAGE INPUT */}
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="mb-4 text-xs text-gray-400"
            />

            {/* EXCEL INPUT */}
            <label className="border-2 border-dashed border-[#222] p-10 text-center cursor-pointer hover:border-blue-600 transition-all block">
                {status === "loading" ? (
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-blue-400 text-xs">{progress}</span>
                    </div>
                ) : (
                    <>
                        <span className="text-gray-400 text-sm block">
                            Drop Excel file here or Click
                        </span>
                        <span className="text-gray-600 text-xs">
                            .xlsx only
                        </span>
                    </>
                )}

                <input
                    type="file"
                    accept=".xlsx"
                    className="hidden"
                    onChange={handleExcelUpload}
                    disabled={status === "loading"}
                />
            </label>

            {/* DOWNLOAD */}
            {downloadData && (
                <button
                    onClick={() => {
                        const ws = XLSX.utils.json_to_sheet(downloadData);
                        const wb = XLSX.utils.book_new();
                        XLSX.utils.book_append_sheet(wb, ws, "URLs");
                        XLSX.writeFile(wb, "GoRankory_Batch_Results.xlsx");
                    }}
                    className="mt-6 bg-white text-black py-3 px-4 text-xs font-bold uppercase"
                >
                    Download URL Index Report
                </button>
            )}
        </motion.div>
    );
}
