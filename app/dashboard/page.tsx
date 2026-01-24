"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiPlus, FiDatabase, FiClock, FiLayers, FiActivity } from 'react-icons/fi';

interface Stats {
  totalArticles: number;
  expiringSoon: number;
  totalBatches: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<Stats>({ totalArticles: 0, expiringSoon: 0, totalBatches: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/dashboard/stats', { 
          method: 'GET',
          credentials: 'include'
        });
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        if (data.success) setStats(data.data);
      } catch (error) {
        console.error("Failed to load stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Index', value: stats.totalArticles, icon: FiDatabase },
    { label: 'Expiring Soon', value: stats.expiringSoon, icon: FiClock, color: 'text-red-600' },
    { label: 'Active Batches', value: stats.totalBatches, icon: FiLayers },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4 border-b border-zinc-900 pb-8">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <FiActivity className="text-indigo-500 text-sm" />
            <h1 className="text-xl font-bold tracking-tighter text-white uppercase">Dashboard</h1>
          </div>
          <p className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-medium">
            System status and indexing metrics
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/dashboard/upload"
            className="group inline-flex items-center gap-2 bg-white hover:bg-zinc-200 text-black text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-[2px] transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.03)]"
          >
            <FiPlus className="text-sm stroke-[3]" />
            New Upload
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#080808] border border-zinc-900 p-5 rounded-[2px] hover:border-zinc-700 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <p className="text-[9px] text-zinc-500 uppercase font-bold tracking-[0.2em] group-hover:text-zinc-300 transition-colors">
                  {stat.label}
                </p>
                <Icon className="text-zinc-700 group-hover:text-indigo-500 transition-colors text-xs" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold tracking-tighter ${stat.color || 'text-white'}`}>
                  {loading ? "---" : stat.value.toLocaleString()}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#080808] border border-zinc-900 p-8 rounded-[2px] border-dashed flex flex-col items-center text-center group"
      >
        <div className="relative mb-4">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-30" />
        </div>
        <h3 className="text-[10px] font-bold mb-2 uppercase tracking-[0.2em] text-zinc-300">Engine Operational</h3>
        <p className="text-[11px] text-zinc-500 max-w-sm mb-6 leading-relaxed font-medium">
          The GoRankory article lifecycle is active. Your global sitemaps are being synchronized and served via Edge CDN.
        </p>
        <Link
          href="/dashboard/articles"
          className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-indigo-500 transition-all pb-1 flex items-center gap-2"
        >
          Explore Live Index
        </Link>
      </motion.div>
    </div>
  );
}