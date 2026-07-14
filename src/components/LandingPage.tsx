import React from "react";
import { Sparkles, MessageSquare, Code, Package, Download, Zap, Star, Shield, ArrowRight } from "lucide-react";

interface LandingPageProps {
  setView: (view: string) => void;
  user: any;
}

export default function LandingPage({ setView, user }: LandingPageProps) {
  return (
    <div className="relative overflow-hidden transition-colors">
      {/* Background Radial Purple Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px] dark:bg-purple-600/15" />
      <div className="pointer-events-none absolute top-[40%] right-10 h-[300px] w-[300px] rounded-full bg-indigo-600/5 blur-[100px] dark:bg-indigo-600/10" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-10 text-center sm:px-6 lg:px-8 sm:pt-28 sm:pb-16">
        {/* Powered Pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50/60 px-3.5 py-1.5 text-xs font-semibold text-purple-700 dark:border-purple-500/20 dark:bg-purple-950/40 dark:text-purple-300">
          <Sparkles className="h-3.5 w-3.5 text-purple-500 animate-pulse" />
          <span>✨ Powered by Gemini & Qwen 2.5</span>
        </div>

        {/* Headline */}
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
          Build Chrome Extensions <br />
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-400">
            with Words
          </span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg text-zinc-600 dark:text-zinc-400">
          Type your idea in plain English. Our advanced AI instantly codes, structures, packages, and delivers a fully ready Manifest V3 browser extension. No code, no compilation, just download and install.
        </p>

        {/* CTAs */}
        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <button
            onClick={() => setView(user ? "generate" : "signup")}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all hover:scale-102 cursor-pointer"
            id="hero-start-btn"
          >
            Start Building Free <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("signup")}
            className="rounded-xl border border-zinc-200 bg-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            id="hero-browse-btn"
          >
            Browse Gallery
          </button>
        </div>
      </section>

      {/* Stats Row */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {/* Stat 1 */}
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">10K+</div>
              <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Extensions Generated</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Star className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">4.9 / 5.0</div>
              <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Average Rating</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/45 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">100%</div>
              <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Manifest V3 Compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            From Idea to Installed Extension
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
            Create, verify, customize, and pack extensions in under 60 seconds.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Horizontal Line connecting steps */}
          <div className="absolute top-1/2 left-4 right-4 hidden h-0.5 -translate-y-1/2 bg-zinc-200 dark:bg-zinc-800 md:block" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-4 rounded-xl z-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-500/20 font-bold text-xl">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">1. Describe Your Idea</h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                Type what you need in natural language. Optionally toggle features like webhooks, auto-translation, or monetization.
              </p>
              <span className="absolute top-0 right-4 text-6xl font-black text-zinc-100 dark:text-zinc-900/50 -z-10 select-none">01</span>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-4 rounded-xl z-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold text-xl">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">2. AI Generates Code</h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                Gemini processes the specifications, building the HTML popup structure, CSS layout, and JS logic files dynamically.
              </p>
              <span className="absolute top-0 right-4 text-6xl font-black text-zinc-100 dark:text-zinc-900/50 -z-10 select-none">02</span>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center bg-white dark:bg-[#0a0a0f] p-4 rounded-xl z-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-500/20 font-bold text-xl">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">3. Download & Install</h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                Review your live interactive sandbox popup and download the compiled .zip. Simply load unpacked directly in Chrome!
              </p>
              <span className="absolute top-0 right-4 text-6xl font-black text-zinc-100 dark:text-zinc-900/50 -z-10 select-none">03</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-zinc-50/50 dark:bg-zinc-950/20 rounded-3xl border border-zinc-100 dark:border-zinc-900">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 p-4">
          {/* Feature 1 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <Sparkles className="h-8 w-8 text-purple-500" />
            <h4 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">AI-Powered Generation</h4>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Tailors precise code logic matching Manifest V3 security, injecting content scripts, option tabs, or background workers safely.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <Download className="h-8 w-8 text-indigo-500" />
            <h4 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">Instant Download</h4>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Saves time by packaging complete folder trees instantly into standard format .zip files. Drag-and-drop into Chrome Extensions tab.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <Zap className="h-8 w-8 text-teal-500" />
            <h4 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">Conversational Copilot</h4>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Not happy with a style, width, or script callback? Just chat with the AI Copilot to modify elements iteratively in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-tr from-purple-900 via-indigo-900 to-zinc-950 p-8 sm:p-14 border border-indigo-500/20 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.1),transparent_40%)]" />
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Create Your First Chrome Extension?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-indigo-200">
            Join thousands of developers and non-technical builders bringing customized widgets, automations, and productivity shields to life!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 relative z-10">
            <button
              onClick={() => setView(user ? "generate" : "signup")}
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-900 hover:bg-zinc-100 transition-all shadow-md cursor-pointer"
              id="cta-bottom-signup"
            >
              Create An Account
            </button>
            <button
              onClick={() => setView("signup")}
              className="rounded-xl border border-indigo-400/30 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-all cursor-pointer"
              id="cta-bottom-gallery"
            >
              Explore Templates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
