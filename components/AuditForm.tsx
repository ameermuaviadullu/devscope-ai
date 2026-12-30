"use client";

import { useState } from "react";

interface AuditResult {
  architectureSummary: string;
  bugsFound: string[];
  generatedReadme: string;
}

export default function AuditForm() {
  const [inputCode, setInputCode] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    setIsSubmitting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: inputCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze code");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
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
          placeholder="Paste any code snippet here (e.g., function divide(a, b) { return a / b; })..."
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-4 text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium py-3 rounded-lg transition cursor-pointer"
        >
          {isSubmitting ? "Analyzing with Gemini AI..." : "Analyze Code & Generate README"}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="bg-red-950/50 border border-red-800 text-red-300 rounded-xl p-4 text-sm">
          {error}
        </div>
      )}

      {/* Real AI Results */}
      {result && (
        <div className="space-y-6">
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-emerald-400">Architecture Summary</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{result.architectureSummary}</p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-amber-400">Bugs & Edge Cases Found</h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
              {result.bugsFound.map((bug, index) => (
                <li key={index}>{bug}</li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-sky-400">Generated README.md</h2>
            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap">
              {result.generatedReadme}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
