import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-white">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          DevScope AI
        </Link>

        <div className="flex items-center gap-3 text-sm">
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-slate-900 text-slate-400 text-xs border border-slate-800">
            Built by Ameer Muavia
          </span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/20 transition font-medium"
          >
            Source Code
          </a>
        </div>
      </div>
    </nav>
  );
}
