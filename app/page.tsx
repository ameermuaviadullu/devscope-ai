import Navbar from "@/components/Navbar";
import AuditForm from "@/components/AuditForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-14 space-y-10">
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
            AI-Powered Codebase Intelligence
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Turn Any Code Into Docs & Bug Audits
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Paste a public GitHub repository URL or raw code snippet to instantly
            generate a clean README, architecture summary, and bug report.
          </p>
        </section>

        <AuditForm />
      </main>
    </div>
  );
}
