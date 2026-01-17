"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

type BulkUploadProps = {
    userId: string;
    imageFile: File | null;
};

export default function BulkUpload({ userId, imageFile }: BulkUploadProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [progress, setProgress] = useState("");
    const [downloadData, setDownloadData] = useState<any[] | null>(null);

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
                const wb = XLSX.read(evt.target?.result, { type: "binary" });
                const ws = wb.Sheets[wb.SheetNames[0]];

                const rows = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];

                const articles = rows
                    .slice(1)
                    .filter((r) => r[0])
                    .map((r) => ({
                        title: String(r[0]).trim(),
                        articleHtml: String(r[1] || "").trim(),
                        metaHtml: String(r[2] || "").trim(),
                    }));

                if (!articles.length) throw new Error("No valid rows");

                setProgress("Uploading to server...");

                const formData = new FormData();
                formData.append("userId", userId);
                formData.append("articles", JSON.stringify(articles));
                if (imageFile) formData.append("image", imageFile);

                const res = await fetch("/api/articles/upload", {
                    method: "POST",
                    body: formData,
                });

                const result = await res.json();

                if (!res.ok) throw new Error(result.error);

                setDownloadData(result.urls);
                setStatus("success");
            } catch (err: any) {
                alert(err.message);
                setStatus("idle");
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <motion.div className="bg-[#0a0a0a] p-6 border border-[#1a1a1a]">
            <p className="text-xs mb-4">Status: {status.toUpperCase()}</p>

            <label className="border-2 border-dashed p-10 block cursor-pointer">
                <input
                    type="file"
                    accept=".xlsx"
                    hidden
                    onChange={handleExcelUpload}
                />
                Upload Excel (.xlsx)
            </label>

            {downloadData && (
                <button
                    className="mt-6 bg-white text-black px-4 py-2 text-xs font-bold"
                    onClick={() => {
                        const ws = XLSX.utils.json_to_sheet(downloadData);
                        const wb = XLSX.utils.book_new();
                        XLSX.utils.book_append_sheet(wb, ws, "URLs");
                        XLSX.writeFile(wb, "Batch_Result.xlsx");
                    }}
                >
                    Download Report
                </button>
            )}
        </motion.div>
    );
}