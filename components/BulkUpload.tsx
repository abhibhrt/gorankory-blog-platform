"use client";
import React, { useState } from "react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

type BulkUploadProps = {
    userId: string;
    image?: string | null;
};

export default function BulkUpload({ userId, image }: BulkUploadProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [progress, setProgress] = useState("");
    const [downloadData, setDownloadData] = useState<any[] | null>(null);

    const handleFileUpload = async (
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
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];

                const data = XLSX.utils.sheet_to_json(ws, {
                    header: 1,
                }) as any[][];

                setProgress(`Processing ${data.length - 1} rows...`);

                const articles = data
                    .slice(1)
                    .filter(
                        (row) => row[0] && row[0].toString().trim() !== ""
                    )
                    .map((row) => ({
                        title: String(row[0] || "").trim(),
                        articleHtml: String(row[1] || "").trim(),
                        metaHtml: String(row[2] || "").trim(),
                    }));

                if (articles.length === 0) {
                    alert("No valid data found in Excel.");
                    setStatus("idle");
                    return;
                }

                setProgress("Uploading to server...");

                const res = await fetch("/api/articles/upload", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userId,
                        articles,
                        image, // 👈 image forwarded here
                    }),
                });

                const result = await res.json();

                if (result.success) {
                    setDownloadData(result.urls);
                    setStatus("success");
                    setProgress("Upload Complete");
                } else {
                    throw new Error(result.error || "Server error");
                }
            } catch (err: any) {
                console.error("Upload error", err);
                alert("Error: " + err.message);
                setStatus("idle");
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 rounded-[2px] max-w-2xl mx-auto"
        >
            <h2 className="text-xl font-bold mb-1 text-white tracking-tight">
                Bulk Ingestion
            </h2>
            <p className="text-gray-500 text-[11px] uppercase tracking-widest mb-6 font-mono">
                Status: {status.toUpperCase()}
            </p>

            <div className="flex flex-col gap-4">
                <label
                    className={`border-2 border-dashed ${status === "loading"
                            ? "border-blue-900"
                            : "border-[#222]"
                        } p-10 text-center cursor-pointer hover:border-blue-600 transition-all rounded-[2px] bg-[#050505]`}
                >
                    <div className="flex flex-col items-center gap-2">
                        {status === "loading" ? (
                            <div className="flex flex-col items-center">
                                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2" />
                                <span className="text-blue-400 text-xs font-bold font-mono">
                                    {progress}
                                </span>
                            </div>
                        ) : (
                            <>
                                <span className="text-gray-400 text-sm font-medium">
                                    Drop Excel file here or Click
                                </span>
                                <span className="text-gray-600 text-[10px] uppercase font-bold tracking-tighter">
                                    Max 1500 rows / .xlsx only
                                </span>
                            </>
                        )}
                    </div>

                    <input
                        type="file"
                        accept=".xlsx"
                        className="hidden"
                        onChange={handleFileUpload}
                        disabled={status === "loading"}
                    />
                </label>

                {downloadData && (
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={() => {
                            const ws = XLSX.utils.json_to_sheet(downloadData);
                            const wb = XLSX.utils.book_new();
                            XLSX.utils.book_append_sheet(
                                wb,
                                ws,
                                "Live_URLs"
                            );
                            XLSX.writeFile(
                                wb,
                                `GoRankory_Batch_Results.xlsx`
                            );
                        }}
                        className="bg-white text-black py-3 px-4 rounded-[2px] text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-gray-200"
                    >
                        Download URL Index Report
                    </motion.button>
                )}
            </div>
        </motion.div>
    );
}