import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

interface AnalyzeRequest {
  code: string;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local. Please restart npm run dev." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const body = (await request.json()) as AnalyzeRequest;

    if (!body.code || !body.code.trim()) {
      return NextResponse.json(
        { error: "Please provide a code snippet or repository details." },
        { status: 400 }
      );
    }

    const prompt = `You are a senior software architect and security auditor. Analyze the following code or repository input and provide:
1. A concise architecture summary.
2. A list of potential bugs, edge cases, or security issues.
3. A clean, production-ready README.md in Markdown format.

Input to analyze:
${body.code}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            architectureSummary: {
              type: Type.STRING,
              description: "Concise summary of the code structure and purpose.",
            },
            bugsFound: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of potential bugs, anti-patterns, or security issues.",
            },
            generatedReadme: {
              type: Type.STRING,
              description: "Clean README.md content in Markdown format.",
            },
          },
          required: ["architectureSummary", "bugsFound", "generatedReadme"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }

    const parsedAudit = JSON.parse(resultText);
    return NextResponse.json({ success: true, data: parsedAudit }, { status: 200 });
  } catch (error) {
    console.error("Analysis API Error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to analyze code.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
