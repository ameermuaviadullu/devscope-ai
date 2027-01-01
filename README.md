🚀 DevScope AI — AI Codebase Auditor & README Generator

DevScope AI is a full-stack AI developer utility built with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Google Gemini 3.5 Flash Lite. Paste any raw code snippet to instantly generate a clear architecture summary, catch subtle logic or security bugs, and export a production-ready README.md in one click.
🔗 Live Demo: https://devscope-ai-gamma.vercel.app
💻 GitHub Repository: https://github.com/ameermuaviadullu/devscope-ai

✨ Key Features

• ⚡ Instant Architecture & Logic Summary: Breaks down complex code snippets into clear, human-readable explanations.
• 🛡️ Automated Bug & Security Audit: Detects off-by-one errors, assignment-vs-comparison bugs, SQL injection risks, and missing edge-case checks.
• 📄 One-Click README.md Export: Generates clean Markdown documentation with a built-in Copy Markdown button.
• 🔒 Secure Server-Side AI Processing: Uses Next.js Route Handlers (app/api/analyze/route.ts) to isolate API keys on the server—never exposing secrets to the browser.
• 📐 Deterministic JSON Outputs: Enforces strict responseSchema validation with the @google/genai SDK so the UI always receives structured, reliable data.

🛠️ Tech Stack & Architecture


Layer	Technology	Purpose
Framework
	Next.js 16 (App Router)	Hybrid Server & Client Component rendering
Language
	TypeScript	Strict type safety across API payloads & UI state
Styling
	Tailwind CSS	Responsive, dark-mode developer interface
AI Model
	Google Gemini 3.5 Flash Lite	Fast, structured code auditing & Markdown generation
SDK
	@google/genai	Official Google Gen AI Node.js/TypeScript SDK
Deployment
	Vercel	Serverless edge hosting & environment secret management

🛠️ Tech Stack & ArchitectureExport to Sheets

Project Structure

Show Code
Download diagram SVG

🚀 Getting Started Locally

Follow these steps to run DevScope AI on your local machine:

1. Clone the Repository

bash
git clone https://github.com/ameermuaviadullu/devscope-ai.git
cd devscope-ai
Use code with caution.

2. Install Dependencies

bash
npm install
Use code with caution.

3. Configure Environment Variables

Create a .env.local file in the root directory and add your free API key from Google AI Studio:
env
GEMINI_API_KEY=your_gemini_api_key_here
Use code with caution.

4. Start the Development Server

bash
npm run dev
Use code with caution.
Open http://localhost:3000 in your browser to use the app.

👨‍💻 About the Developer

Ameer Muavia Dullu
BS Computer Science Student (2024–2028) — University of Layyah, Pakistan
Full-Stack Developer & AI Automation Engineer building practical web applications and LLM-powered workflows.
• GitHub: @ameermuaviadullu
• LinkedIn: Ameer Muavia Dullu
• X (Twitter): @AMEERMUAVI51888
• Threads: @m_ameer_muavia_

📄 License

This project is open-source and available under the MIT License.
