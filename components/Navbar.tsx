import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          DevScope AI
        </Link>

        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span className="hidden sm:inline">Next.js + Gemini</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:border-slate-700 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
