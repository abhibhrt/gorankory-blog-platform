import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiArrowLeft, FiShield, FiCalendar, FiActivity } from 'react-icons/fi';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectDB();
  const article = await Article.findOne({ slug });
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} | GoRankory Index`,
    description: article.metaDesc,
  };
}

export default async function BlogDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectDB();

  const article = await Article.findOne({ slug });

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="border-b border-zinc-900 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/blogs"
            className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Article List
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-[9px] font-mono text-zinc-700 uppercase tracking-tighter">
              ID: {article._id.toString().slice(-12).toUpperCase()}
            </span>
            <FiActivity className="text-indigo-500 animate-pulse text-xs" />
          </div>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Banner Image */}
        {article.image?.url && (
          <div className="mb-16">
            <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-black">
              <img
                src={article.image.url}
                alt={article.title}
                className="w-full h-auto max-h-[60vh] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        )}

        {/* Header Section */}
        <header className="mb-12 border-l-4 border-indigo-600 pl-8">
          <div className="flex flex-wrap gap-4 items-center mb-6">
            <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase px-2.5 py-1 rounded-sm">
              <FiShield className="text-[12px]" />
              Verified Ingestion
            </div>
            <div className="flex items-center gap-2 text-zinc-500 text-[11px] font-mono uppercase tracking-widest">
              <FiCalendar className="text-zinc-600" />
              {new Date(article.createdAt).toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
            {article.title}
          </h1>
        </header>

        {/* MAIN HTML CONTENT RENDERER */}
        <section className="relative">
          <div
            className="
              /* Tailwind Typography Classes */
              prose prose-zinc prose-invert max-w-none
              
              /* Links Styling (Make sure they work & look good) */
              prose-a:text-indigo-400 prose-a:font-medium prose-a:underline prose-a:decoration-indigo-500/30 hover:prose-a:text-indigo-300 transition-colors
              
              /* Headings */
              prose-h2:text-3xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:text-white prose-h2:mt-12 prose-h2:mb-6
              prose-h3:text-2xl prose-h3:font-semibold prose-h3:text-zinc-100
              
              /* Body Text */
              prose-p:text-zinc-400 prose-p:leading-relaxed prose-p:text-lg
              
              /* Lists & Quotes */
              prose-li:text-zinc-400 prose-blockquote:border-l-indigo-500 prose-blockquote:bg-zinc-900/50 prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-md
              
              /* Images inside content */
              prose-img:rounded-md prose-img:border prose-img:border-zinc-800
              
              /* Code Blocks */
              prose-code:text-indigo-300 prose-code:bg-zinc-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-code:before:content-none prose-code:after:content-none
            "
            dangerouslySetInnerHTML={{ __html: article.articleContent }}
          />
        </section>

        {/* Footer Metadata */}
        <footer className="mt-24 pt-10 border-t border-zinc-900">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-3 bg-[#080808] border border-zinc-900 p-8 rounded-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                <FiActivity size={120} />
              </div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                Context Metadata
              </h4>
              <p className="text-sm text-zinc-500 italic leading-relaxed font-medium">
                "{article.metaDesc}"
              </p>
            </div>

            <div className="flex flex-col justify-center border border-zinc-900 border-dashed p-6 rounded-lg text-center">
              <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest mb-1">Status</span>
              <span className="text-[11px] font-mono text-emerald-500 uppercase tracking-tighter">Indexed_Active</span>
            </div>
          </div>
        </footer>
      </article>
    </main>
  );
}