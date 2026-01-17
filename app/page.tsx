"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
} satisfies import("framer-motion").Variants;


export default function Page() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30">
      <main className="max-w-7xl mx-auto px-4 pt-20 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center space-y-6"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center border border-zinc-800 bg-zinc-900/50 px-2.5 py-1 rounded-[2px]"
          >
            <span className="w-1 h-1 bg-indigo-500 mr-2 rounded-full animate-pulse" />
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.25em]">
              Next-Gen SEO Automation
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[ -0.04em] max-w-4xl mx-auto leading-[0.95]"
          >
            Scale your content <br />
            <span className="text-zinc-600 font-medium tracking-tight">
              without the overhead.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-zinc-500 max-w-lg mx-auto text-[13px] md:text-sm leading-relaxed tracking-tight"
          >
            Deploy enterprise-grade SEO lifecycles. Transform massive Excel datasets
            into high-ranking assets with automated 90-day purging for peak index health.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="pt-6 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link
              href="/blogs"
              className="bg-white text-black border border-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest rounded-[2px] hover:bg-zinc-200 transition-all active:scale-[0.98]"
            >
              See Blogs
            </Link>

            <Link href="/documentation" className="bg-transparent border border-zinc-800 px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest rounded-[2px] hover:bg-zinc-900 hover:border-zinc-700 transition-all text-zinc-400">
              Documentation
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <section aria-label="Core Features">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-32"
          >
            <FeatureCard
              title="Excel Processing"
              desc="Handle 1000+ rows of article data, HTML content, and meta descriptions in milliseconds."
            />
            <FeatureCard
              title="SEO Optimized"
              desc="Dynamic sitemaps and automated meta tags powered by the core GoRankory engine."
            />
            <FeatureCard
              title="90-Day Lifecycle"
              desc="Automated database purging maintains high-speed performance and indexing relevance."
            />
          </motion.div>
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-[#080808] border border-zinc-900 p-5 rounded-[2px] group hover:border-zinc-700 transition-all duration-300">
      <div className="w-6 h-[1px] bg-indigo-500 mb-4 group-hover:w-10 transition-all duration-500" />
      <h3 className="text-[11px] font-bold uppercase tracking-widest mb-2 text-zinc-200">
        {title}
      </h3>
      <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">
        {desc}
      </p>
    </div>
  );
}