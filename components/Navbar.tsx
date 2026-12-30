import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-white">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          DevScope AI
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <a href="#tool" className="hidden sm:inline text-slate-400 hover:text-white transition">
            AI Auditor
          </a>
          <a href="#developer" className="hidden sm:inline text-slate-400 hover:text-white transition">
            Developer
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-slate-200 transition text-xs font-medium"
          >
            <img
              src="/profile.jpg"
              alt="Ameer Muavia Dullu"
              className="w-5 h-5 rounded-full object-cover border border-emerald-500"
            />
            <span>Ameer Muavia</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
