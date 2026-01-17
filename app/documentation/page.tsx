"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUserPlus, FiUpload, FiSearch, FiZap, FiDatabase, 
  FiGlobe, FiShield, FiTerminal, FiChevronRight 
} from 'react-icons/fi';

const sections = [
  {
    title: "Account Initialization",
    icon: FiUserPlus,
    content: "Access the 'Auth' terminal to register your identity. GoRankory uses secure session protocols to isolate your article deployments. Once authenticated, you gain access to the private Console where your SEO metrics are synchronized.",
  },
  {
    title: "Bulk Data Ingestion",
    icon: FiUpload,
    content: "Unlike traditional CMS platforms, GoRankory is built for scale. Navigate to 'New Upload' and provide an .xlsx file. The system parses your data into three primary nodes: Title (Column A), HTML Body (Column B), and SEO Meta (Column C).",
  },
  {
    title: "Network Distribution",
    icon: FiGlobe,
    content: "Upon ingestion, articles are distributed across our global Edge Network. Every article is assigned a unique slug and integrated into the global sitemap automatically, ensuring search engine crawlers can index your content within hours.",
  },
  {
    title: "The SEO Engine",
    icon: FiZap,
    content: "GoRankory improves SEO through high-speed SSR (Server Side Rendering), automated schema markup, and lean HTML delivery. We eliminate bloated JavaScript, resulting in perfect Core Web Vitals scores that search engines prioritize.",
  }
];

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Hero Header */}
        <header className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6 text-indigo-500"
          >
            <FiTerminal className="text-xl" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em]">System Documentation v1.0</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-[ -0.06em] text-white leading-none mb-8"
          >
            How GoRankory <br /> <span className="text-zinc-700 italic">Functions.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-lg max-w-2xl leading-relaxed"
          >
            A high-performance SEO injection engine designed to scale content across the digital landscape with industrial precision.
          </motion.p>
        </header>

        {/* Documentation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900 mb-20">
          {sections.map((section, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#080808] p-10 hover:bg-[#0a0a0a] transition-colors group"
            >
              <section.icon className="text-indigo-500 text-2xl mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-white text-lg font-bold tracking-tight mb-4 uppercase italic">
                {i + 1}. {section.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Process Visualizer */}
        <div className="mb-20">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 mb-10 text-center">Data Lifecycle Protocol</h4>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-12 px-8 bg-[#080808] border border-zinc-900 rounded-[2px] border-dashed">
            <Step icon={FiDatabase} label="Excel Ingestion" />
            <FiChevronRight className="hidden md:block text-zinc-800" />
            <Step icon={FiZap} label="SSR Processing" />
            <FiChevronRight className="hidden md:block text-zinc-800" />
            <Step icon={FiGlobe} label="Edge Deployment" />
            <FiChevronRight className="hidden md:block text-zinc-800" />
            <Step icon={FiSearch} label="Indexation" />
          </div>
        </div>

        {/* SEO Technicals Table */}
        <div className="bg-[#080808] border border-zinc-900 p-8 rounded-[2px]">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-400 mb-8 flex items-center gap-2">
            <FiShield /> SEO Optimization Specs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-3">Semantic HTML</h5>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                We wrap your raw content in clean $H_1$, $H_2$, and $P$ tags, ensuring search bots identify hierarchy instantly.
              </p>
            </div>
            <div>
              <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-3">Dynamic XML Sitemaps</h5>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                The moment you upload, our server-side scripts update your `/sitemap.xml`, notifying Google of new content.
              </p>
            </div>
            <div>
              <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-3">Edge Cache Headers</h5>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Articles are cached at the edge for sub-100ms load times, a critical ranking factor for mobile SEO.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center bg-[#0a0a0a] text-zinc-400 hover:border-indigo-500 hover:text-white transition-all">
        <Icon size={20} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">{label}</span>
    </div>
  );
}