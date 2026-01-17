import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-[#111] mt-20 bg-[#020202] w-full">
            <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-zinc-800 rounded-[1px]" />
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-medium">
                        © {currentYear} <span className="text-zinc-300">GoRankory Systems</span>.
                        <span className="hidden sm:inline"> Engineered for Performance.</span>
                    </p>
                </div>

                <nav aria-label="Footer Navigation">
                    <ul className="flex gap-6">
                        <li>
                            <Link
                                href="/privacy"
                                className="text-[10px] text-zinc-500 hover:text-white uppercase font-bold tracking-widest transition-colors"
                            >
                                Privacy
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/terms"
                                className="text-[10px] text-zinc-500 hover:text-white uppercase font-bold tracking-widest transition-colors"
                            >
                                Terms
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/status"
                                className="text-[10px] text-zinc-500 hover:text-white uppercase font-bold tracking-widest transition-colors"
                            >
                                API Status
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] text-zinc-600 uppercase font-mono tracking-tighter">
                        Systems Nominal
                    </span>
                </div>
            </div>
        </footer>
    );
}