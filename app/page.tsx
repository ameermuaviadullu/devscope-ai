import Navbar from "@/components/Navbar";
import AuditForm from "@/components/AuditForm";

const SOCIAL_LINKS = [
  { label: "GitHub", url: "https://github.com" },
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "X (Twitter)", url: "https://x.com" },
  { label: "Threads", url: "https://threads.com_" },
  { label: "Facebook", url: "https://facebook.com" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12 space-y-20">
        {/* 1. DEVSCOPE AI HERO + TOOL */}
        <section className="space-y-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
              Next.js 16 • TypeScript • Gemini 3.5 Flash Lite
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              DevScope AI — Code Auditor & README Generator
            </h1>
            <p className="text-slate-400 text-base sm:text-lg">
              Paste any code snippet to instantly generate an architecture summary,
              detect logic bugs, and export a clean README.md.
            </p>
          </div>

          <AuditForm />
        </section>

        {/* 2. ABOUT THE DEVELOPER (YOUR COMPLETE PROFILE) */}
        <section id="developer" className="border-t border-slate-800/80 pt-16 space-y-8">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              About the Engineer
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Built & Engineered by Ameer Muavia Dullu
            </h2>
          </div>

          {/* Main Profile Card */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-8 shadow-xl">
            <div className="text-center space-y-3 shrink-0">
              <img
                src="/profile.png"
                alt="Ameer Muavia Dullu"
                className="w-28 h-28 rounded-full object-cover border-2 border-emerald-500 shadow-lg mx-auto"
              />
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                Open to Remote Roles
              </span>
            </div>

            <div className="space-y-4 flex-1 text-center md:text-left">
              <div>
                <h3 className="text-2xl font-bold text-white">Ameer Muavia Dullu</h3>
                <p className="text-sm text-emerald-400 font-medium">
                  Full-Stack Developer & AI Automation Engineer • Layyah, Pakistan
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                BS Computer Science student at the University of Layyah (2024–2028),
                building production-ready full-stack web apps, LLM-powered developer
                tools, and AI automation workflows using Next.js, TypeScript, Python,
                FastAPI, and Gemini/OpenAI APIs.
              </p>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {[
                  "Next.js",
                  "TypeScript",
                  "React",
                  "Tailwind CSS",
                  "Python",
                  "FastAPI",
                  "Gemini API",
                  "AI Agents & RAG",
                  "PHP & MySQL",
                  "Git & Vercel",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs rounded-md bg-slate-950 border border-slate-800 text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* All 5 Social & Portfolio Links */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-2">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white text-xs font-medium transition"
                  >
                    {item.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Education, Experience & Achievements Grid */}
          <div className="grid sm:grid-cols-3 gap-5">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-emerald-400">
                Education (2024 – 2028)
              </span>
              <h4 className="font-bold text-white text-base">
                BS Computer Science
              </h4>
              <p className="text-xs text-slate-400">
                University of Layyah — Focus on Software Engineering, Databases,
                Data Structures & Applied AI.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-emerald-400">
                Experience & Community
              </span>
              <h4 className="font-bold text-white text-base">
                Full-Stack Intern & IEEE
              </h4>
              <p className="text-xs text-slate-400">
                Full-Stack Development Intern at CodeAlpha (Feb 2026) & Student
                Member at IEEE Bahawalpur Sub-Section.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-2">
              <span className="text-xs font-semibold text-emerald-400">
                Certifications & Honors
              </span>
              <h4 className="font-bold text-white text-base">
                Google AI & CM Laptop Award
              </h4>
              <p className="text-xs text-slate-400">
                Google AI Fundamentals Certified (Coursera), Cisco Networking Labs,
                and CM Punjab Laptop Program Recipient.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 mt-12">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Ameer Muavia Dullu • Built with Next.js, TypeScript & Gemini AI</p>
          <a
            href="mailto:ameermuaviadullu@gmail.com"
            className="hover:text-emerald-400 transition"
          >
            ameermuaviadullu@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}
