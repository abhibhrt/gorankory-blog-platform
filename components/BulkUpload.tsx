"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { nanoid } from "nanoid";

export default function BulkUpload({
    userId,
    storedImage
}: {
    userId: string,
    storedImage: { url: string, publicId: string } | null
}) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [progress, setProgress] = useState("");
    const [allUrls, setAllUrls] = useState<any[]>([]);

    const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !userId) return;

        setStatus("loading");
        try {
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

            const CHUNK_SIZE = 40; // Smaller chunks for high stability
            const batchId = nanoid(10);
            const totalChunks = Math.ceil(allArticles.length / CHUNK_SIZE);
            const tempUrls: any[] = [];

            for (let i = 0; i < allArticles.length; i += CHUNK_SIZE) {
                const currentChunk = Math.floor(i / CHUNK_SIZE) + 1;
                setProgress(`Syncing Block ${currentChunk}/${totalChunks}...`);

                const chunk = allArticles.slice(i, i + CHUNK_SIZE);

                // We send a JSON object now because there's NO File object anymore!
                // This makes the request extremely light.
                const res = await fetch("/api/articles/upload", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userId,
                        batchId,
                        articles: chunk,
                        imageUrl: storedImage?.url || "",
                        imagePublicId: storedImage?.publicId || ""
                    }),
                });

                const result = await res.json();
                if (result.success) tempUrls.push(...result.urls);
            }

            setAllUrls(tempUrls);
            setStatus("success");
            setProgress("Ingestion Complete");
        } catch (err: any) {
            alert(err.message);
            setStatus("idle");
        }
    };

    return (
        <div className="bg-[#050505] border border-zinc-900 p-8">
            <label className="border-2 border-dashed border-zinc-800 p-12 text-center cursor-pointer block hover:bg-zinc-900/40">
                <input type="file" accept=".xlsx" className="hidden" onChange={handleExcelUpload} disabled={status === 'loading'} />
                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">
                    {status === 'loading' ? progress : "Select Data Stream (.xlsx)"}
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