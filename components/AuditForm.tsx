"use client";

import { useState } from "react";

interface AuditResult {
  architectureSummary: string;
  bugsFound: string[];
  generatedReadme: string;
}

const SAMPLE_CODE = `function calculateDiscount(price, discountPercent) {
  if (discountPercent > 100) {
    return price;
  }
  const finalPrice = price - (price * discountPercent / 10);
  return finalPrice;
}`;

export default function AuditForm() {
  const [inputCode, setInputCode] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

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

  const handleCopyReadme = () => {
    if (!result?.generatedReadme) return;
    navigator.clipboard.writeText(result.generatedReadme);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="tool" className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="codeInput" className="text-sm font-medium text-slate-200">
            Paste Code Snippet or Repository Logic
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setInputCode(SAMPLE_CODE)}
              className="text-xs font-medium text-emerald-400 hover:underline cursor-pointer"
            >
              Load Sample Code
            </button>
            <span className="text-xs text-slate-500">{inputCode.length} chars</span>
          </div>
        </div>

        <textarea
          id="codeInput"
          rows={7}
          required
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          placeholder="Paste TypeScript, JavaScript, Python, or SQL code here..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          style={{ backgroundColor: "#059669" }}
          className="w-full hover:opacity-90 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition cursor-pointer shadow-lg"
        >
          {isSubmitting ? "Analyzing with Gemini AI..." : "Analyze Code & Generate README"}
        </button>
      </form>

      {error && (
        <div className="bg-red-950/50 border border-red-800 text-red-300 rounded-xl p-4 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-emerald-400">
              1. Architecture & Logic Summary
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {result.architectureSummary}
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="text-lg font-semibold text-amber-400">
              2. Bug & Security Audit
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-300">
              {result.bugsFound.map((bug, index) => (
                <li key={index}>{bug}</li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-sky-400">
                3. Generated README.md
              </h2>
              <button
                type="button"
                onClick={handleCopyReadme}
                className="px-3 py-1 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
              >
                {copied ? "Copied!" : "Copy Markdown"}
              </button>
            </div>
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap">
              {result.generatedReadme}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
