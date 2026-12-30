"use client";

import { useState } from "react";

export default function AuditForm() {
  const [inputCode, setInputCode] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Input captured! Ready to connect Gemini/OpenAI API on Day 3.");
    }, 500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl"
    >
      <div className="flex items-center justify-between">
        <label htmlFor="codeInput" className="text-sm font-medium text-slate-200">
          Repository URL or Code Snippet
        </label>
        <span className="text-xs text-slate-500">{inputCode.length} chars</span>
      </div>

      <textarea
        id="codeInput"
        rows={7}
        required
        value={inputCode}
        onChange={(e) => setInputCode(e.target.value)}
        placeholder="Paste a GitHub URL (e.g., https://github.com) or raw code snippet..."
        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-4 text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition cursor-pointer"
      >
        {isSubmitting ? "Preparing Audit..." : "Analyze Code & Generate README"}
      </button>
    </form>
  );
}
