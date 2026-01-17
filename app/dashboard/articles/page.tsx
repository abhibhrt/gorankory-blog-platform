"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiExternalLink, FiGlobe, FiCpu, FiAlertCircle } from 'react-icons/fi';

interface ArticleItem {
    _id: string;
    title: string;
    slug: string;
    createdAt: string;
}

export default function MyArticles() {
    const [articles, setArticles] = useState<ArticleItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    const observer = useRef<IntersectionObserver | null>(null);
    const lastElementRef = useCallback((node: HTMLDivElement) => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1);
            }
        });
        if (node) observer.current.observe(node);
    }, [loading, hasMore]);

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.success) setUserId(data.userId);
            });
    }, []);

    useEffect(() => {
        if (!userId) return;

        const fetchArticles = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/articles?userId=${userId}&page=${page}&limit=30`);
                const data = await res.json();

                if (data.success) {
                    setArticles(prev => [...prev, ...data.articles]);
                    if (data.articles.length < 10) setHasMore(false);
                }
            } catch (err) {
                console.error("Fetch Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, [userId, page]);

    const calculateDaysLeft = (createdAt: string) => {
        const createdDate = new Date(createdAt);
        const expiryDate = new Date(createdDate.getTime() + 90 * 24 * 60 * 60 * 1000);
        const diff = expiryDate.getTime() - new Date().getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <FiGlobe className="text-indigo-500 text-sm" />
                        <h1 className="text-xl font-bold tracking-tighter text-white uppercase">Active Articles</h1>
                    </div>
                    <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-medium">Tracking indexed deployments</p>
                </div>
                <div className="text-[10px] bg-zinc-900 text-zinc-400 px-3 py-1.5 font-bold border border-zinc-800 rounded-[2px] uppercase tracking-widest">
                    {articles.length} Loaded
                </div>
            </div>

            <div className="bg-[#080808] border border-zinc-900 rounded-[2px] overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-zinc-900 bg-[#0c0c0c]">
                                <th className="p-4 text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Deployment Info</th>
                                <th className="p-4 text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Protocol Route</th>
                                <th className="p-4 text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Status</th>
                                <th className="p-4 text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Lifecycle</th>
                                <th className="p-4 text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em] text-right">Command</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {articles.map((article, i) => {
                                const daysLeft = calculateDaysLeft(article.createdAt);
                                return (
                                    <motion.tr
                                        key={article._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                        className="hover:bg-[#0a0a0a] transition-all group border-zinc-900"
                                    >
                                        <td className="p-4">
                                            <div className="text-[13px] font-bold text-zinc-200 group-hover:text-white transition-colors truncate max-w-[300px]">
                                                {article.title}
                                            </div>
                                            <div className="text-[9px] text-zinc-600 mt-1 font-mono uppercase tracking-tighter">
                                                REF: {article._id.slice(-12)}
                                            </div>
                                        </td>
                                        <td className="p-4 text-[10px] font-mono text-zinc-500">
                                            <span className="text-zinc-700">/blogs/</span>
                                            {article.slug.slice(0, 15)}...
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center gap-1.5 text-[9px] text-emerald-500 font-bold uppercase tracking-widest">
                                                <span className="h-1 w-1 bg-emerald-500 rounded-full animate-pulse" />
                                                Live
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-20 bg-zinc-900 h-[3px] rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all duration-1000 ${daysLeft < 15 ? 'bg-rose-600' : 'bg-indigo-600'}`}
                                                        style={{ width: `${(daysLeft / 90) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-tighter">
                                                    {daysLeft}D REMAINING
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link
                                                href={`/blogs/${article.slug}`}
                                                target="_blank"
                                                className="inline-flex items-center gap-2 text-[10px] font-bold border border-zinc-800 px-4 py-1.5 hover:bg-white hover:text-black hover:border-white transition-all rounded-[1px] tracking-widest uppercase"
                                            >
                                                Open <FiExternalLink className="text-[10px]" />
                                            </Link>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <div ref={lastElementRef} className="p-10 border-t border-zinc-900 bg-[#080808]">
                    {loading && (
                        <div className="flex justify-center items-center gap-3">
                            <FiCpu className="animate-spin text-zinc-500 text-sm" />
                            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
                                Fetching More..
                            </span>
                        </div>
                    )}
                    {!hasMore && articles.length > 0 && (
                        <div className="flex justify-center items-center gap-2 opacity-50">
                            <FiAlertCircle className="text-zinc-600 text-xs" />
                            <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
                                End of Articles
                            </span>
                        </div>
                    )}
                    {!loading && articles.length === 0 && (
                        <div className="text-center py-10 text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
                            Zero records in local cache.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}