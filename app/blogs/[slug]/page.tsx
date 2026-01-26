"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { FiArrowLeft, FiCalendar, FiActivity, FiLoader, FiUser } from 'react-icons/fi';
import NotFound from '@/app/not-found';

export default function BlogDetails() {
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`/api/blogs/${slug}`);
        const data = await res.json();
        setArticle(data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <FiLoader className="text-indigo-500 animate-spin size-8" />
      </div>
    );
  }

  if (!article || article.error) {
    return <NotFound />;
  }

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const foundUrls = article.metaDesc?.match(urlRegex);
  const targetUrl = foundUrls ? foundUrls[0] : "#";

  const formattedMetaDesc = article.metaDesc?.replace(
    /𝐕𝐢𝐬𝐢𝐭 𝐮𝐬 𝐧𝐨𝐰!/g,
    `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-400 underline font-bold hover:text-white transition-colors">𝐕𝐢𝐬𝐢𝐭 𝐮𝐬 𝐧𝐨𝐰</a>`
  ).replace(urlRegex, '');

  const formattedArticleContent = article.articleContent?.replace(
    urlRegex,
    (url: string) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-indigo-400 underline hover:text-white transition-colors">${url}</a>`
  );

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-indigo-500/30">
      <nav className="border-b border-zinc-900 bg-[#050505]/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/blogs" className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Article List
          </Link>
          <FiActivity className="text-indigo-500 animate-pulse text-xs" />
        </div>
      </nav>

      <article className="max-w-6xl mx-auto px-4 py-16">
        {/* Clickable Image */}
        {article.image?.url && (
          <div className="mb-16">
            <a href={targetUrl} target="_blank" rel="noopener noreferrer" className="block group">
              <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-black group-hover:border-indigo-500/50 transition-colors">
                <img src={article.image.url} alt={article.title} className="w-full h-auto max-h-[60vh] object-cover group-hover:scale-[1.01] transition-transform duration-500" />
              </div>
            </a>
          </div>
        )}

        <header className="mb-12 border-l-4 border-indigo-600 pl-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-500/20 uppercase">Verified Report</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-4 leading-[1.1]">{article.title}</h1>
          <div className="flex items-center gap-4 text-zinc-500 text-[11px] font-mono uppercase">
            <span className="flex items-center gap-1.5"><FiCalendar className="text-indigo-500" /> {new Date(article.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-1.5"><FiUser className="text-indigo-500" /> {article.userId?.name || 'System Agent'}</span>
          </div>
        </header>

        {/* Content Section */}
        <section className="relative mb-20">
          <div
            className="prose prose-zinc prose-invert max-w-none 
              prose-a:text-indigo-400 prose-a:underline 
              [&_a]:text-indigo-400 [&_a]:underline
              prose-p:text-zinc-400 prose-p:text-lg prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.articleContent ? formattedArticleContent : '<p>No content available.</p>' }}
          />
        </section>

        {/* Footer Info Grid */}
        <footer className="mt-24 pt-10 border-t border-zinc-900">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Left: Meta Description (Spans 2 columns) */}
            <div className="md:col-span-2 bg-[#080808] border border-zinc-900 p-6 rounded-lg relative overflow-hidden">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                Context Metadata
              </h4>
              <div
                className="text-sm text-zinc-500 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: formattedMetaDesc }}
              />
            </div>

            {/* Right: Posted By Section */}
            <div className=" p-6 rounded-lg flex flex-col ">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 mb-4">Verification Entity</h4>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <FiUser className="text-indigo-400 text-lg" />
                </div>
                <div>
                  <p className="text-[11px] text-zinc-500 font-medium uppercase tracking-tighter leading-none mb-1">Posted By</p>
                  <p className="text-sm font-bold text-white leading-none truncate">
                    {article.userId?.name || 'Authorized User'}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-900/50">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-600 uppercase">Date</span>
                  <span className="text-[10px] font-mono text-indigo-400">{new Date(article.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

          </div>
        </footer>
      </article>
    </main>
  );
}