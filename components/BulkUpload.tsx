"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { nanoid } from "nanoid";

export default function BulkUpload({ userId, imageFile }: { userId: string, imageFile: File | null }) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [progress, setProgress] = useState("");
    const [allUrls, setAllUrls] = useState<any[]>([]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !userId) return;

        setStatus("loading");
        setAllUrls([]);

        try {
            // 1. Parse Excel
            const data = await file.arrayBuffer();
            const workbook = XLSX.read(data, { type: 'array' });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const json = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];

            const allArticles = json.slice(1)
                .filter(row => row[0])
                .map(row => ({
                    title: row[0],
                    articleHtml: row[1],
                    metaHtml: row[2]
                }));

            // 2. Initial Image Upload (Upload once to get URL)
            let imageUrl = "";
            let imagePublicId = "";
            if (imageFile) {
                setProgress("Uploading master image...");
                const imgData = new FormData();
                imgData.append("image", imageFile);
                // Note: You might need a simple helper API to just upload an image
                // For now, we'll assume the first chunk handles it or use your ImageHandler logic
            }

            // 3. Chunking Logic
            const CHUNK_SIZE = 50; // Send 50 rows at a time
            const batchId = nanoid(10);
            const totalChunks = Math.ceil(allArticles.length / CHUNK_SIZE);
            const tempUrls: any[] = [];

            for (let i = 0; i < allArticles.length; i += CHUNK_SIZE) {
                const currentChunk = Math.floor(i / CHUNK_SIZE) + 1;
                setProgress(`Processing Batch ${currentChunk} of ${totalChunks}...`);

                const chunk = allArticles.slice(i, i + CHUNK_SIZE);
                const formData = new FormData();
                formData.append("userId", userId);
                formData.append("batchId", batchId);
                formData.append("articles", JSON.stringify(chunk));
                
                // On the first chunk, you can send the actual file. 
                // On others, you could send the URL returned by the first.
                if (imageFile && i === 0) {
                    formData.append("image", imageFile);
                }

                const res = await fetch("/api/articles/upload", {
                    method: "POST",
                    body: formData,
                });

                const result = await res.json();
                if (result.success) {
                    tempUrls.push(...result.urls);
                } else {
                    throw new Error(`Batch ${currentChunk} failed: ${result.error}`);
                }
            }

            setAllUrls(tempUrls);
            setStatus("success");
            setProgress("All data deployed successfully.");

        } catch (err: any) {
            alert(err.message);
            setStatus("idle");
        }
    };

    return (
        <div className="bg-[#080808] border border-zinc-900 p-6 rounded shadow-xl">
            <h2 className="text-white font-bold mb-4 uppercase tracking-tighter italic">Sequential Ingestion</h2>
            
            <label className="border-2 border-dashed border-zinc-800 p-12 text-center cursor-pointer block hover:bg-zinc-900/50">
                <input type="file" accept=".xlsx" className="hidden" onChange={handleUpload} disabled={status === 'loading'} />
                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                    {status === 'loading' ? progress : "Select Excel Source"}
                </span>
            </label>

            {status === 'success' && (
                <button 
                    onClick={() => {
                        const ws = XLSX.utils.json_to_sheet(allUrls);
                        const wb = XLSX.utils.book_new();
                        XLSX.utils.book_append_sheet(wb, ws, "Index");
                        XLSX.writeFile(wb, "Batch_Report.xlsx");
                    }}
                    className="mt-4 w-full bg-indigo-600 text-white py-3 text-[10px] font-bold uppercase tracking-widest"
                >
                    Download Full URL Report ({allUrls.length} items)
                </button>
            )}
        </div>
    );
}