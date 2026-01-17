import Link from "next/link";

interface NavbarProps {
  user?: {
    name: string;
    email: string;
    image?: string;
  } | null;
}

export default function Navbar({ user = null }: NavbarProps) {
  const isLoggedIn = user !== null;

  return (
    <nav className="border-b border-[#1a1a1a] bg-[#050505]/90 backdrop-blur-xl sticky top-0 z-50 w-full" aria-label="Main Navigation">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">

        {/* Logo Section */}
        <Link href="/" className="flex items-center group" aria-label="GoRankory Home">
          <img src="/icon.png" alt="GoRankory Logo" className="w-15 h-13" />
          <span className="text-lg font-bold tracking-tighter text-white uppercase">
            GoRankory
          </span>
        </Link>

        {/* Action Section */}
        <div className="flex items-center gap-5">
          {!isLoggedIn ? (
            <>
              <Link
                href="/auth/signin"
                className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="bg-white text-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-[2px] hover:bg-zinc-200 transition-all active:scale-95"
              >
                Get Started
              </Link>
            </>
          ) : (
            <Link href="/dashboard" className="flex items-center gap-3 pl-4 border-l border-[#1a1a1a]">
              <div className="flex flex-col items-end leading-none">
                <span className="text-[11px] font-bold text-white tracking-tight">{user.name}</span>
                <span className="text-[9px] text-zinc-500 font-medium">{user.email}</span>
              </div>
              <div className="w-8 h-8 bg-zinc-800 border border-[#222] rounded-full overflow-hidden flex items-center justify-center">
                {user.image ? (
                  <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[10px] font-bold text-zinc-400">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}