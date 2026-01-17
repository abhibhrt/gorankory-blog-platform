"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiHash, FiArrowRight, FiLoader, FiGlobe } from 'react-icons/fi';

interface Blog {
  _id: string;
  title: string;
  slug: string;
  image?: { url: string };
  createdAt: string;
}

const shuffleArray = (array: Blog[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function PublicBlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastBlogElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchBlogs();
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore, cursor]);

  const fetchBlogs = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const url = cursor ? `/api/blogs?cursor=${cursor}` : '/api/blogs';
      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        const randomizedBatch = shuffleArray(data.blogs);
        setBlogs(prev => [...prev, ...randomizedBatch]);
        setCursor(data.nextCursor);
        setHasMore(data.hasMore);
      }
    } catch (err) {
      console.error("Transmission Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 py-20">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FiGlobe className="text-indigo-500 text-2xl" />
              <h1 className="text-xl font-bold tracking-tighter text-white uppercase">Public Articles</h1>
            </div>
            <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-medium">Load Articles On Scroll</p>
          </div>
          <div className="text-[10px] bg-zinc-900 text-zinc-400 px-3 py-1.5 font-bold border border-zinc-800 rounded-[2px] uppercase tracking-widest">
            {blogs.length} Fetched
          </div>
        </div>

        <div className="grid gap-2">
          {blogs.map((blog, i) => {
            const isLastElement = blogs.length === i + 1;
            return (
              <motion.div
                key={blog._id}
                ref={isLastElement ? lastBlogElementRef : null}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-[#080808] border border-zinc-900 hover:border-zinc-700 transition-all rounded-[2px] relative overflow-hidden"
                >
                  <div className="flex items-center gap-6 z-10">
                    <div className="hidden md:flex flex-col items-center">
                      <img src={blog.image?.url || ""} alt="blog image" className="w-20 h-16 object-cover rounded-[5px]" />
                    </div>
                    <div>
                      <h2 className="text-sm md:text-base font-bold text-zinc-200 group-hover:text-white transition-colors tracking-tight">
                        {blog.title}
                      </h2>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-tighter">
                          Posted On: {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                        <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">
                          ID-{blog._id.slice(-6).toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-indigo-400 transition-all">
                    Read Entry <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 py-10 border-t border-zinc-900/50">
          {loading && (
            <div className="flex justify-center items-center gap-3 text-zinc-500">
              <FiLoader className="animate-spin text-sm" />
              <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Fetching More...</span>
            </div>
          )}
          {!hasMore && blogs.length > 0 && (
            <div className="text-center">
              <span className="text-[9px] font-mono text-zinc-700 uppercase tracking-[0.2em] bg-zinc-900/30 px-4 py-2 rounded-full border border-zinc-900">
                End of Public Index — {blogs.length} Articles Cached
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}